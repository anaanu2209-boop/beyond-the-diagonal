import unittest
from itertools import product
from math import sqrt
from statistics import NormalDist
import json
from lab import run,OPTIONS
from server import app,ROUTES

def case(k,**kw):
    return run(k,tuple((a,str(b)) for a,b in kw.items()))

class ResearchTests(unittest.TestCase):
    def test_gaussian(self):
        nd=NormalDist()
        for direction in OPTIONS['geometry']['direction']:
            for level in (90,95):
                for seed in (1,2):
                    rows=case('geometry',direction=direction,level=level,restart=seed)['rows']
                    self.assertAlmostEqual(rows[0]['coverage'],level/100)
                    for r in rows:
                        self.assertLess(abs(r['empirical']-r['coverage']),.021)
                        self.assertLessEqual(r['mf_kl'],r['advi_kl']+1e-7)
                        self.assertGreaterEqual(r['fullrank_advi_kl'],-1e-7)
                    z=nd.inv_cdf(.5+level/200)
                    rho=rows[3]['posterior_rho']
                    ratio={'sum':1-rho,'contrast':1+rho,'single':1-rho**2}[direction]
                    self.assertAlmostEqual(2*nd.cdf(z*sqrt(ratio))-1,rows[3]['coverage'])
    def test_grid(self):
        for k in OPTIONS:
            opt=OPTIONS[k]
            for values in product(*opt.values()):
                result=case(k,**dict(zip(opt,values)))
                self.assertTrue(result['rows'])
                json.dumps(result,allow_nan=False)
            for q,code in [('unknown=1',400),('',200)]:
                app(dict(PATH_INFO='/api/'+k,REQUEST_METHOD='GET',QUERY_STRING=q),
                    lambda s,h:self.assertEqual(int(s[:3]),code))

    def test_boundaries(self):
        api = '/api/geometry'
        for route in ROUTES:
            self.assertTrue(route in ('/', '/map') or route.startswith('/geometry/'))
        for path,query,code in [(api,'',200),(api,'unknown=1',400),
                               (api,'cell=bad',400),
                               (api,'cell=g2_90&cell=g2_90',400),
                               ('/health','',200),('/api/other','',404),
                               ('/other/poc','',404),('/../server.py','',404),
                               ('/app.js','',200),('/style.css','',200)]+[(p,'',200) for p in ROUTES]:
            app(dict(PATH_INFO=path,REQUEST_METHOD='GET',QUERY_STRING=query),
                lambda status,h:self.assertEqual(int(status[:3]),code))
