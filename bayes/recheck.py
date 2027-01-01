"""Recompute Gaussian references and investigate a flagged 25-dimensional chain."""
from fit import pm, np, az, DATA, RAW, json, diagnostic, perf_counter
from scipy.linalg import solve
for case in sorted(DATA.glob('g*.json')):
    d,r=map(int,case.stem[1:].split('_'))
    S=np.eye(d)*(1-r/100)+r/100
    y=np.load(RAW/(case.stem+'-observations.npy'))
    doc=json.loads(case.read_text())
    m=solve(50*np.eye(d)+S,y.sum(0))
    V=solve(50*np.eye(d)+S,S)
    assert np.isfinite(y).all()
    np.testing.assert_allclose(doc['ref'],m,atol=1e-11)
    np.testing.assert_allclose(doc['ref_cov'],V,atol=1e-11)
    print(case.stem,'analytic check passed')
# Secondary analysis only. Preserve every original result.
S=np.eye(25)*.4+.6
y=np.load(RAW/'g25_60-observations.npy')
with pm.Model() as model:
    b=pm.Normal('b',0,1,shape=25)
    pm.MvNormal('obs',mu=b,cov=S/50,observed=y.mean(0))
    start=perf_counter()
    fit=pm.sample(3000,tune=1500,chains=4,cores=1,target_accept=.95,
                  random_seed=95173,progressbar=False)
    check=diagnostic(fit,perf_counter()-start)
    print(check)
    np.savez_compressed(RAW/'recheck25.npz',chains=fit.posterior.b.values)
    (DATA/'recheck25.json').write_text(json.dumps(check,allow_nan=False))
