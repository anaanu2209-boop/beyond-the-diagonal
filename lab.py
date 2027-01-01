"""Hidden directions · local analysis of the bundled research snapshot."""
import json
import math
from functools import lru_cache
from pathlib import Path
from statistics import NormalDist, mean

ROOT = Path(__file__).resolve().parent
CELLS=['g2_0','g2_30','g2_60','g2_90','g5_60','g10_60','g25_60','g50_60']
METHODS=('advi','fullrank_advi','nuts')
N=NormalDist()

@lru_cache(maxsize=18)
def read(name):
    return json.loads((Path(__file__).parent/'data'/(name+'.json')).read_text())

def choose(rec,restart):
    return {k:rec[k] if k=='nuts' else rec[k][restart-1] for k in METHODS}

def diagnostics(rec,restart):
    return {k:{s:v for s,v in model.items() if s not in ('mean','cov')}
            for k,model in choose(rec,restart).items()}

def project(report,v):
    loc=sum(x*y for x,y in zip(v,report['mean']))
    variance=sum(v[i]*v[j]*c for i,row in enumerate(report['cov']) for j,c in enumerate(row))
    return loc,math.sqrt(variance)

def logdet(cov):
    # Positive definite Cholesky factor, used only for Gaussian KL.
    L=[[0.]*len(cov) for _ in cov]
    for i in range(len(L)):
        for j in range(i+1):
            x=cov[i][j]-sum(L[i][k]*L[j][k] for k in range(j))
            L[i][j]=math.sqrt(x) if i==j else x/L[j][j]
    return 2*sum(math.log(row[i]) for i,row in enumerate(L))

def geometry(cell,direction,level,restart):
    z=N.inv_cdf(.5+level/200)
    rows=[]
    for name in CELLS:
        d,r=map(int,name[1:].split('_'))
        a,b=1+(d-1)*r/100,1-r/100
        A,B=a/(50+a),b/(50+b)
        V=(A+(d-1)*B)/d
        D=d/(1/A+(d-1)/B)
        target={'sum':A,'contrast':B,'single':V}[direction]
        v={'sum':[1/math.sqrt(d)]*d,'contrast':[2**-.5,-2**-.5]+[0.]*(d-2),
           'single':[1.]+[0.]*(d-1)}[direction]
        fit=read(name)
        m=sum(x*y for x,y in zip(v,fit['ref']))
        sim=read('calibration')[name][direction]
        row=dict(cell=name,d=d,rho=r/100,posterior_rho=(A-B)/(d*V),mean=m,sd=math.sqrt(target),
                 mf_sd=math.sqrt(D),mf_kl=(math.log(A/D)+(d-1)*math.log(B/D))/2,
                 exact_width=2*z*math.sqrt(target),mf_width=2*z*math.sqrt(D),
                 coverage=2*N.cdf(z*math.sqrt(D/target))-1,nominal=level/100,
                 empirical=sim[str(level)]['mf'],mcse=sim[str(level)]['se'],exact_empirical=sim[str(level)]['full'],
                 covariance_parameters=d*(d+1)//2)
        for key,f in choose(fit,restart).items():
            loc,sd=project(f,v)
            err=[x-y for x,y in zip(f['mean'],fit['ref'])]
            C=f['cov']
            row[key+'_mean']=loc
            row[key+'_sd']=sd
            row[key+'_seconds']=f['seconds']
            row[key+'_cov_error']=math.sqrt(sum((x-y)**2 for u,w in zip(C,fit['ref_cov']) for x,y in zip(u,w))/(A*A+(d-1)*B*B))
            if key!='nuts':
                trace=sum(w[i] for i,w in enumerate(C))/B+(1/A-1/B)*sum(map(sum,C))/d
                quad=sum(x*x for x in err)/B+(1/A-1/B)*sum(err)**2/d
                row[key+'_kl']=.5*(trace+quad-d+math.log(A)+(d-1)*math.log(B)-logdet(C))
        rows.append(row)
    return dict(rows=rows,current=rows[CELLS.index(cell)],checks=diagnostics(read(cell),restart),
                traces=read('traces')[cell],recheck=read('recheck25') if cell=='g25_60' else None,
                calibration=read('calibration')[cell],data_seed=read(cell)['data_seed'],
                source='Beyond Approximation §§7–10. Synthetic Gaussian benchmark, 50 observations per fit.')


OPTIONS = {
    "geometry": {
        "cell": [
            "g2_90",
            "g2_0",
            "g2_30",
            "g2_60",
            "g5_60",
            "g10_60",
            "g25_60",
            "g50_60"
        ],
        "direction": [
            "sum",
            "single",
            "contrast"
        ],
        "level": [
            95,
            90
        ],
        "restart": [
            1,
            2
        ]
    }
}
RUNNERS = {"geometry": geometry}

@lru_cache(maxsize=24)
def run(project,query=()):
    opts = OPTIONS[project]
    if len(dict(query))!=len(query) or set(dict(query))-set(opts):
        raise ValueError('Unexpected or repeated control')
    values = {}
    for key,choices in opts.items():
        raw = dict(query).get(key,str(choices[0]))
        matches = [v for v in choices if str(v)==raw]
        if not matches:
            raise ValueError('Invalid value for '+key)
        values[key] = matches[0]
    result = RUNNERS[project](**values)
    return dict(result,project=project,parameters=values,version='2.0')
