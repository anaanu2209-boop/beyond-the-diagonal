"""Independent numerical checks for the bundled pilot."""
from pathlib import Path
import json
import numpy as np
from scipy.integrate import quad
from scipy.optimize import minimize
from scipy.special import expit,logit,roots_hermitenorm
from scipy.stats import norm,binom

BASE=Path(__file__).resolve().parent
DATA=BASE.parent/'data'
def gauss_check(name):
    # Independent precision and calibration check using random sufficient statistics.
    d,r=map(int,name[1:].split('_'))
    rho=r/100
    S=rho+(1-rho)*np.eye(d)
    V=np.linalg.inv(50*np.linalg.inv(S)+np.eye(d))
    P=np.linalg.inv(V)
    D=np.diag(1/P.diagonal())
    seed=4300+d*100+r
    gen=np.random.default_rng(seed)
    theta=gen.normal(size=(10000,d))
    obs=theta+np.einsum('ij,kj->ik',gen.normal(size=theta.shape),np.linalg.cholesky(S/50))
    estimates=np.einsum('ij,jk->ik',obs,np.eye(d)-V)
    assert np.all(np.isfinite(estimates))
    results=dict(seed=seed,repeats=len(theta))
    for key,v in [('single',np.eye(d)[0]),('sum',np.ones(d)/np.sqrt(d)),('contrast',(np.eye(d)[0]-np.eye(d)[1])/np.sqrt(2))]:
        dev=np.einsum('ij,j->i',estimates-theta,v)
        vr=float(np.einsum('i,ij,j',v,V,v))
        vf=float(np.einsum('i,ij,j',v,D,v))
        cell=dict(bias=float(dev.mean()),mse=float(np.mean(dev**2)),variance=float(np.var(np.einsum('ij,j->i',estimates,v),ddof=1)))
        for level in [90,95]:
            z=norm.ppf(.5+level/200)
            hits=np.abs(dev)<=z*np.sqrt(vf)
            exact=np.abs(dev)<=z*np.sqrt(vr)
            coverage=2*norm.cdf(z*np.sqrt(vf/vr))-1
            assert abs(hits.mean()-coverage)<.021
            cell[level]=dict(mf=float(hits.mean()),full=float(exact.mean()),
                             se=float(hits.std(ddof=1)/100),paired_se=float((hits.astype(float)-exact).std(ddof=1)/100))
        results[key]=cell
    print(name,results['sum'][95],results['contrast'][95])
    return results

if __name__=='__main__':
    cases=['g2_0','g2_30','g2_60','g2_90','g5_60','g10_60','g25_60','g50_60']
    result={key:gauss_check(key) for key in cases}
    (DATA/'calibration.json').write_text(json.dumps(result,allow_nan=False))
