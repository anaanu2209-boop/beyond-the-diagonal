const paper = {
  "id": "003",
  "code": "G",
  "folder": "bayesian-inference",
  "field": "Bayesian statistics · Geometry",
  "title": "Hidden directions",
  "question": "Can one mean-field posterior give intervals that are too narrow for a sum and too wide for a difference?",
  "dataset": "Gaussian location",
  "sample": "80,000 simulations",
  "method": "Directional coverage",
  "map": [
    [
      "references",
      "Evidence",
      "Conjugate Gaussian baseline"
    ],
    [
      "knowledge",
      "Method",
      "Reverse-KL projections"
    ],
    [
      "poc",
      "Experiment",
      "Vary correlation and dimension"
    ],
    [
      "idea",
      "Decision",
      "Trust a contrast or escalate"
    ],
    [
      "thesis",
      "Test",
      "Coverage of specified projections"
    ],
    [
      "future",
      "Remaining gap",
      "Performance outside conjugacy"
    ]
  ],
  "idea": [
    [
      "A decision a marginal check can miss",
      "A forecasting team may need the total of several latent demands and the difference between two regions. The same posterior approximation can suppress common uncertainty and exaggerate a contrast even when every fitted mean is correct."
    ],
    [
      "What is already known",
      "Mean-field covariance errors [G1] and shrinkage [G2] are established. The proposed tool audits a declared set of downstream quantities and separates the unavoidable cost of a family restriction from the additional error of fitting it."
    ],
    [
      "Pilot result",
      "With two parameters, input correlation 0.9 and 50 observations, posterior correlation is about 0.897. The ideal mean-field 95% interval covers roughly 47% for the normalized sum and 99% for the normalized difference under prior-predictive sampling. Full-rank Gaussian VI can exactly represent this target. The fitted version need not attain that optimum."
    ],
    [
      "Try it",
      "Hold the cell fixed and switch from sum to contrast, then select the independent Gaussian cell. Compare the theoretical width with both optimization seeds. Review raw timing separately from approximation quality."
    ]
  ],
  "thesis": [
    [
      "MSc · A projection audit before accepting approximate inference",
      "Test whether auditing declared projections identifies five-point coverage shortfalls missed by coordinate-only checks. Proposed target: at least 15 percentage points more sensitivity at the same 5% false alarm rate on unseen covariance structures. Gaussian identities are known controls, not a new algorithm."
    ],
    [
      "Independent evaluation",
      "Use independent covariance designs as the replication unit. Split by matrix family. Include diagonal, block, sparse and rotated spectra. Define audited projections before fitting. Compare default and tuned budgets. Use paired differences with matrix-cluster resampling. Require Monte Carlo SE below one point per primary coverage estimate, planning at least 2,501 independent datasets for worst-case binomial precision."
    ],
    [
      "Compute and stopping",
      "Fit all three methods repeatedly on the same datasets with separate data and optimizer seeds. Randomize fit order, separate setup and steady-state costs, measure memory and flag all failures. Report the proportion passing accuracy and time constraints jointly. Do not infer a complexity law from one timing per cell [G3]."
    ],
    [
      "PhD · Reliable decisions outside the Gaussian family",
      "Study bounds for a finite collection of task-specific projections in nonconjugate models. Benchmark on held-out posterior families [G9], against error bounds [G10] and simulation calibration [G8]. Report conditions where a bound is vacuous or the reference is unreliable."
    ]
  ],
  "knowledge": [
    [
      "Conjugate model",
      "Each vector has mean θ and known equicorrelation S. The prior is standard multivariate normal. With n = 50, precision P = I + n S⁻¹ and mean m = P⁻¹ n S⁻¹ x̄. The observed sample mean is sufficient."
    ],
    [
      "Variational optimum",
      "Maximizing ELBO minimizes KL(q‖p) at fixed data. For a Gaussian q, the optimum mean is m. Differentiating with respect to a diagonal variance gives (Pjj − 1/Djj)/2, hence Djj = 1/Pjj. The free covariance optimum is P⁻¹. Relative covariance error uses the Frobenius norm divided by the exact covariance norm. No sample-based NUTS KL is claimed."
    ],
    [
      "Which direction?",
      "Input eigenvalues are a = 1 + (d−1)ρ and b = 1−ρ. Map s to s/(50+s) to obtain A and B. Mean-field variance D = d/(1/A + (d−1)/B). Exact variance at squared sum alignment w is wA + (1−w)B. The ideal mean-field coverage is 2Φ(z√(D / variance))−1. The normalized contrast has w=0, a coordinate has w=1/d, and the normalized sum has w=1."
    ],
    [
      "Two distinct experiments",
      "The simulation draws the truth from the prior 10,000 times per cell. MCSE refers to that exercise, not optimizer error. Each fitted cell instead uses one fixed truth equally spaced between −0.5 and +0.5. Dimensionality is crossed with only one input correlation. The Gaussian design isolates geometry but does not estimate logistic scaling."
    ],
    [
      "Shared PyMC protocol",
      "Two independent stochastic seeds per VI family. Each gets 15,000 Adam steps at 0.006 with four objective samples per step. Initial and final loss windows contain 500 steps. A fixed budget does not certify convergence. NUTS uses four sequential chains with 700 warmup and 1,000 retained draws each. The display thins traces only. Timings include possible compilation and exclude downstream summaries."
    ],
    [
      "Screening rule",
      "Flag any divergence, depth 10 hit, BFMI below 0.3, rank R-hat at least 1.01 or bulk or tail ESS below 400. Report the maximum coefficient mean MCSE. These diagnostics cannot rule out every failure or certify precision of a specific tail."
    ],
    [
      "Flagged comparison",
      "The primary 25-dimensional NUTS fit failed the R-hat screen. A separate longer run used 1,500 warmup and 3,000 retained draws per chain with target acceptance 0.95. Neither supersedes the exact Gaussian reference."
    ]
  ],
  "future": [
    [
      "1 · Proposal weeks 1–2",
      "Lock estimands and decide what coverage loss is tolerable. Add correlated blocks and transformations. Test the independence identity and compare repeated timing budgets."
    ],
    [
      "2 · Weeks 3–4",
      "Repeat optimizer and sampler fits across datasets, extending the fixed-n dimension sweep to logistic regression. Keep the first failed chains in the denominator."
    ],
    [
      "3 · Weeks 5–6",
      "Build an accuracy–time frontier with peak memory. External validation and a paired manuscript analysis precede publication. Defer the optional mixture study until mode diagnostics are feasible."
    ]
  ],
  "refs": [
    [
      "Giordano, Broderick & Jordan · JMLR 2018",
      "Covariances, Robustness, and Variational Bayes",
      "https://www.jmlr.org/papers/v19/17-670.html",
      "Prior work on covariance estimation and linear response."
    ],
    [
      "Margossian & Saul · UAI 2023",
      "The Shrinkage-Delinkage Trade-off",
      "https://proceedings.mlr.press/v216/margossian23a.html",
      "Nearest theoretical precedent for factorized Gaussian shrinkage."
    ],
    [
      "Ko et al. · ICML 2024",
      "Provably Scalable Black-Box Variational Inference with Structured Variational Families",
      "https://proceedings.mlr.press/v235/ko24d.html",
      "Scaling results under stated assumptions."
    ],
    [
      "Kucukelbir et al. · JMLR 2017",
      "Automatic Differentiation Variational Inference",
      "https://jmlr.org/papers/v18/16-107.html",
      "Gaussian ADVI and unconstrained parameterizations."
    ],
    [
      "Hoffman & Gelman · JMLR 2014",
      "The No-U-Turn Sampler",
      "https://jmlr.org/papers/v15/hoffman14a.html",
      "How Hamiltonian trajectory lengths adapt."
    ],
    [
      "Vehtari et al. · Bayesian Analysis 2021",
      "Rank-normalization, folding, and localization",
      "https://doi.org/10.1214/20-BA1221",
      "Rank R-hat, ESS and practical convergence checks."
    ],
    [
      "Yao et al. · ICML 2018",
      "Yes, but Did It Work? Evaluating Variational Inference",
      "https://proceedings.mlr.press/v80/yao18a.html",
      "Diagnostic alternatives to inspecting a stable loss alone."
    ],
    [
      "Talts et al. · preprint 2018",
      "Validating Bayesian Inference Algorithms with Simulation-Based Calibration",
      "https://arxiv.org/abs/1804.06788",
      "Prior simulation. This pilot measures coverage, not a full rank-histogram SBC experiment."
    ],
    [
      "Magnusson et al. · AISTATS 2025",
      "posteriordb",
      "https://proceedings.mlr.press/v258/magnusson25a.html",
      "Existing benchmark and candidate external cases."
    ],
    [
      "Huggins et al. · AISTATS 2020",
      "Validated Variational Inference via Practical Posterior Error Bounds",
      "https://proceedings.mlr.press/v108/huggins20a.html",
      "Formal error-bound alternative."
    ]
  ]
}
const main=document.querySelector('main')
const id = 'geometry'
const page = location.pathname.split('/')[2] || 'idea'
const tabs={idea:'Idea',poc:'Working POC',thesis:'Thesis proposal',references:'References',knowledge:'Knowledge',future:'Future work'}
const pct=(n,d=1)=>(n*100).toFixed(d)+'%', num=n=>Math.round(n).toLocaleString('en-US')
const link=(slug,key,text)=>`<a href="/${slug}/${key}">${text}</a>`

const btn=(href,label)=>`<a class="btn" href="${href}">${label} <span>↗</span></a>`
const title=(kicker,heading,subtitle)=>`<section class="intro"><div class="eyebrow">${kicker}</div><h1>${heading}</h1><p>${subtitle}</p></section>`
const select=(n,vals)=>`<select id="${n}" name="${n}">${vals.map(v=>`<option value="${v[0]}">${v[1]}</option>`).join('')}</select>`
const refs=s=>s.replace(/([FBGTCNS])(\d+)/g,(_,a,b)=>`<a class="cite" href="/${id}/references#${a+b}">${a+b}</a>`)
function map(){
  document.title=paper.title+' · Knowledge map'
  main.className=id
  main.innerHTML=title(paper.title,'Knowledge map',paper.question)+
    '<section class="branches"><article>'+paper.map.map(([route,label,detail])=>
      link(id,route,'<small>'+label+'</small>'+detail+' <span>↗</span>')).join('')+'</article></section>'
 }
function project(){
 document.title=paper.title+' · '+tabs[page]+' | Anushka'
 main.className=id
 main.innerHTML=`<section class="mast"><div><div class="eyebrow"><a href="/">Overview</a> / ${paper.id} &nbsp; · &nbsp; ${paper.field}</div><h1>${paper.title}</h1><p>${paper.question}</p></div>
 ${page==='poc'?'<button id="download" disabled>Download results ↓</button>':btn('/'+id+'/poc','Open experiment')}</section>
 <nav class="tabs" aria-label="Project">${Object.entries(tabs).map(([k,t])=>`<a href="/${id}/${k}" ${k===page?'aria-current="page"':''}>${t}</a>`).join('')}</nav><div id="panel"></div>`
 const panel=document.querySelector('#panel')
 if(page==='poc') return experiment(panel)
 const isRefs=page==='references'
 const sections=isRefs?paper.refs:paper[page]
 panel.innerHTML=`<div class="reading"><aside><div class="eyebrow">${paper.id} / ${tabs[page]}</div>
 <h2>${isRefs?sections.length+' sources':paper.method}</h2><p>${isRefs?'Targeted literature review, 31 Dec 2026. Follow links for the original work.':'Research pilot · '+paper.folder+' · '+paper.sample}</p>
 <button id="print">Print / save PDF</button></aside><div>
 ${sections.map(([a,b,c,d],i)=>isRefs?`<section class="ref" id="${paper.code+(i+1)}"><small>[${paper.code+(i+1)}] &nbsp; ${a}</small><h3><a href="${c}" target="_blank" rel="noopener">${b} ↗</a></h3><p>${d}</p><span class="printurl">${c}</span></section>`:`<section><h3>${a}</h3><p>${refs(b)}</p></section>`).join('')}
 <div class="actions">${btn('/'+id+'/poc','Run the pilot')}${link(id,page==='future'?'idea':Object.keys(tabs)[Object.keys(tabs).indexOf(page)+1],'Continue →')}</div></div></div>`
 document.querySelector('#print').onclick=()=>window.print()
 if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView()
}
const controls={"geometry":[["cell","Dimension · input ρ",[["g2_90","2 · 0.90"],["g2_0","2 · 0.00"],["g2_30","2 · 0.30"],["g2_60","2 · 0.60"],["g5_60","5 · 0.60"],["g10_60","10 · 0.60"],["g25_60","25 · 0.60"],["g50_60","50 · 0.60"]]],["direction","Quantity of interest",[["sum","Normalized sum"],["contrast","Pair difference"],["single","First coordinate"]]],["level","Interval",[[95,"95%"],[90,"90%"]]],["restart","VI run",[[1,"Seed A"],[2,"Seed B"]]]]}
async function experiment(panel){
 const search=new URLSearchParams(location.search)
 panel.innerHTML=`<form>${controls[id].map(([n,t,v])=>`<label>${t}${select(n,v)}</label>`).join('')}<button type="reset">Reset</button></form>
 <div id="out" aria-live="polite"></div>`
 const form=panel.querySelector('form'),out=panel.querySelector('#out'),down=document.querySelector('#download')
 for(const el of form.querySelectorAll('select'))if([...el.options].some(o=>o.value===search.get(el.name)))el.value=search.get(el.name)
 let request=0
 async function update(){
  const ticket=++request,q=new URLSearchParams(new FormData(form))
  down.disabled=true
  out.innerHTML='<p>Computing the comparison…</p>'
  try{
   const res=await fetch('/api/'+id+'?'+q)
   if(!res.ok)throw Error('API error')
   const data=await res.json()
   if(ticket!==request)return
   history.replaceState(null,'','?'+q)
   out.innerHTML=bayesPanel(data,{metrics,figure,table,pct})+
   `<div class="actions"><button id="csv">Export rows · CSV ↓</button>${link(id,'knowledge','Methods and assumptions →')}</div>`
   const view=out.querySelector('#view')
   const redraw=()=>bayesChart(data,view.value)
   view.onchange=redraw
   redraw()
   down.disabled=false
   down.onclick=()=>download(JSON.stringify(data,null,2),'json')
   out.querySelector('#csv').onclick=()=>{
    const keys=Object.keys(data.rows[0])
    const csv=v=>typeof v==='string'?'"'+v.replaceAll('"','""')+'"':v??''
    download([keys.join(','),...data.rows.map(r=>keys.map(k=>csv(r[k])).join(','))].join('\n'),'csv')
   }
  }catch(e){if(ticket===request)out.innerHTML='<p role="alert">Could not load this run. Check the local container and retry.</p>';console.error(e)}
 }
 form.onchange=update
 form.onreset=()=>setTimeout(update,0)
 await update()
}
function download(s,ext){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([s],{type:ext==='json'?'application/json':'text/csv'}))
 a.download=paper.folder+'-'+id+'.'+ext
 a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
const metrics=items=>`<div class="metrics">${items.map(([name,value,sub])=>`<div><small>${name}</small><strong>${value}</strong><span>${sub}</span></div>`).join('')}</div>`
const figure=(heading,options)=>`<section class="figure"><div class="fighead"><h2>${heading}</h2><label>View ${select("view",options)}</label></div><div id="plot"></div></section>`
const table=(summary,cols,rows)=>`<details open><summary>${summary}</summary><div class="scroll"><table><thead><tr>${cols.map(x=>'<th>'+x+'</th>').join('')}</tr></thead><tbody>${rows.map(row=>'<tr>'+row.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')}</tbody></table></div></details>`
const fits=['advi','fullrank_advi','nuts']
const labels=['Mean-field VI','Full-rank VI','NUTS']
const f=(x,n=3)=>x.toFixed(n)
function bayesPanel(d,{metrics,figure,table,pct}){
 const {current:r,checks:c,project:id,parameters:p}=d
 const n=c.nuts
 const views=[['trace','NUTS traces'],['loss','VI loss history']]
 let html=''
  html=metrics([['MF coverage',pct(r.coverage,2),'Analytic · '+p.level+'% target'],['Simulated coverage',pct(r.empirical,2),'MCSE '+f(100*r.mcse,2)+' pp'],['Posterior correlation',f(r.posterior_rho,4),'Input ρ = '+r.rho],['MF / exact width',f(r.mf_sd/r.sd,2)+'×','Ideal Gaussian fits']])+
  figure('Uncertainty by direction',[['direction','Coverage by alignment'],['width','Projected density'],...views])+
  `<aside class="notice"><b>${p.direction==='contrast'?'Normalized difference':p.direction==='sum'?'Normalized sum':'Coordinate 1'}</b> At the reverse-KL optimum both means agree. The mean-field interval is ${Math.abs(r.mf_sd-r.sd)<1e-9?'equally wide':r.mf_sd<r.sd?'narrower':'wider'} than the exact one. The simulation used 10,000 prior-predictive datasets. Below, each method was fitted to one shared dataset with 50 observations.</aside>`+
  table('Single dataset · projection and joint error',['Method','Mean','SD','Relative covariance error','KL(q‖p)'],[['Exact / full optimum',f(r.mean),f(r.sd),'0','0'],['Mean-field optimum',f(r.mean),f(r.mf_sd),'—',f(r.mf_kl)],...fits.map((k,i)=>[labels[i],f(r[k+'_mean']),f(r[k+'_sd']),f(r[k+'_cov_error']),i===2?'—':f(r[k+'_kl'])])])+
  table('Eight designs · selected quantity',['d','Input ρ','Posterior ρ','Ideal MF coverage','Exact MC','MF seconds','Full seconds','NUTS seconds'],d.rows.map(x=>[x.d,x.rho,f(x.posterior_rho),pct(x.coverage),pct(x.exact_empirical),...fits.map(k=>f(x[k+'_seconds'],2))]))
 return html+`<aside class="notice"><b>NUTS · ${n.passed?'screen passed':'flagged, inspect before use'}</b> Max R-hat ${f(n.rhat,4)} · min bulk ESS ${Math.round(n.bulk)} · min tail ESS ${Math.round(n.tail)} · ${n.div} divergences · ${n.depth} depth hits · minimum BFMI ${f(n.bfmi)} · max mean MCSE ${f(n.mcse,4)} · ${Math.round(n.ess_per_s)} min bulk ESS/s.
 ${d.recheck?'The separately retained longer run gave R-hat '+f(d.recheck.rhat,4)+' and minimum bulk ESS '+Math.round(d.recheck.bulk)+'. The primary result stays flagged.':''}
</aside>`+
 table('Fit ledger · single-run timing',['Estimator','Seed','Seconds','Initial loss','Previous 500','Final 500'],fits.map((k,i)=>[labels[i],c[k].seed,f(c[k].seconds,2),...['loss_start','loss_previous','loss_end'].map(x=>i===2?'—':f(c[k][x],2))]))+
 `<p class="note">Live calculations use saved PyMC fits. Changing the VI run switches optimizer seeds. Timings include setup and any compilation, so comparisons are exploratory. JSON includes diagnostics and display traces. CSV contains the study rows. <a href="/${id}/references">Sources ↗</a></p>`
}

function density(x,m,s){return Math.exp(-.5*((x-m)/s)**2)/(s*Math.sqrt(2*Math.PI))}
function erf(x){
 const u=1/(1+.3275911*x)
 return 1-(((((1.061405429*u-1.453152027)*u)+1.421413741)*u-.284496736)*u+.254829592)*u*Math.exp(-x*x)
}
function bayesChart(d,view){
 const box=document.querySelector('#plot'), {parameters:p,current:r}=d
 const colors=['#15594d','#c35221','#4854b9','#9b4273']
 let curves=[],names=[],xname='',label=i=>i+1,band,mark,unit='',tip
 const xs=Array.from({length:151},(_,i)=>i/150)
 if(view==='trace'){
   curves=d.traces.chains
   names=['Chain 1','Chain 2','Chain 3','Chain 4']
   label=i=>5*i+1
   xname='Post-warmup draw · first coefficient, every fifth draw'
 }else if(view==='loss'){
   curves=['advi','fullrank_advi'].map(k=>d.traces[k+(p.restart-1)])
   names=labels.slice(0,2)
   label=i=>100*(i+1)
   xname='Iteration · loss averaged over 100 steps'
 }else if(view==='direction'){
   const A=(1+(r.d-1)*r.rho)/(51+(r.d-1)*r.rho),B=(1-r.rho)/(51-r.rho)
   const z=p.level===95?1.959963985:1.644853627
   curves=[xs.map(()=>p.level),xs.map(w=>100*erf(z*r.mf_sd/Math.sqrt(2*(w*A+(1-w)*B))))]
   unit='%'
   mark=p.direction==='sum'?150:p.direction==='single'?150/r.d:0
   names=['Exact','Mean-field optimum']
   label=i=>f(i/150,2)
   xname='Squared alignment with the sum · 0 = contrast, 1 = sum'
 }else if(view==='width'){
   const x=xs.map(v=>r.mean+(v-.5)*8*Math.max(r.sd,r.mf_sd))
   curves=[x.map(t=>density(t,r.mean,r.sd)),...fits.slice(0,2).map(k=>x.map(t=>density(t,r[k+'_mean'],r[k+'_sd'])))]
   label=i=>f(x[i])
   names=['Exact','MF fit','Full fit']
   xname='Projected parameter · density'
 }
 const w=box.clientWidth<600?390:1010,h=256,n=curves[0].length
 const x=i=>59+(w-85)*i/(n-1)
 const values=curves.flat().concat(band?.flat()||[])
 const min=Math.min(0,...values),max=Math.max(...values,unit?100:0)
 const y=v=>15+(max-v)/(max-min||1)*(h-56)
 let svg=''
 for(let i=0;i<=4;i++){
   const value=min+(max-min)*i/4,pos=Math.round(i*(n-1)/4)
   svg+='<path stroke="#e2e6e3" d="M59 '+y(value)+'H'+(w-26)+'"/><text text-anchor="end" x="52" y="'+(y(value)+4)+'">'+f(value,max-min>10?0:2)+unit+'</text><text text-anchor="middle" x="'+x(pos)+'" y="240">'+label(pos)+'</text>'
 }
 const pts=arr=>arr.map((a,i)=>x(i).toFixed(2)+','+y(a).toFixed(2))
 if(band)svg+='<polygon fill="#bee1dc" points="'+pts(band[0]).concat(pts(band[1]).reverse()).join(' ')+'"/>'
 curves.forEach((arr,j)=>{svg+='<polyline fill="none" stroke="'+colors[j]+'" stroke-width="'+(n>180?1.3:2.4)+'" points="'+pts(arr).join(' ')+'"/>'})
 if(mark!==undefined)svg+='<path stroke="#253735" stroke-dasharray="4 3" d="M'+x(mark)+' 15V215"/>'
 box.innerHTML='<div class="legend">'+names.map((s,i)=>'<span><svg width="12" height="12"><circle cx="6" cy="6" r="5" fill="'+colors[i]+'"/></svg>'+s+'</span>').join('')+'</div><svg class="chart" role="img" aria-label="'+xname+'" viewBox="0 0 '+w+' '+h+'">'+svg+'<line y1="15" y2="215" stroke="#465960" stroke-dasharray="2 4"/></svg><div class="axis">'+xname+'</div><input type="range" aria-label="Inspect plot" min="0" max="'+(n-1)+'"><output></output>'
 const slider=box.querySelector('input'),graph=box.querySelector('.chart')
 function inspect(i){
  slider.value=i
  for(const key of ['x1','x2'])graph.querySelector('line').setAttribute(key,x(i))
  box.querySelector('output').textContent=tip?tip(i):label(i)+' · '+names.map((k,j)=>k+' '+f(curves[j][i],unit?1:3)+unit).join(' · ')
 }
 inspect(Math.round(mark??(n-1)/2))
 slider.oninput=()=>inspect(+slider.value)
 graph.onpointermove=graph.onclick=e=>{
   const rect=graph.getBoundingClientRect()
   inspect(Math.max(0,Math.min(n-1,Math.round(((e.clientX-rect.left)*w/rect.width-59)/(w-85)*(n-1)))))
 }
}

document.querySelector('header nav a[href="'+(location.pathname==='/map'?'/map':'/')+'"]').setAttribute('aria-current','page')
if(location.pathname==='/map')map()
else project()
