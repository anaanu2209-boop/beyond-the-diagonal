# Hidden directions · Research record

Can one mean-field posterior give intervals that are too narrow for a sum and too wide for a difference?

## Knowledge map

- [Evidence](http://127.0.0.1:8773/geometry/references) — Conjugate Gaussian baseline
- [Method](http://127.0.0.1:8773/geometry/knowledge) — Reverse-KL projections
- [Experiment](http://127.0.0.1:8773/geometry/poc) — Vary correlation and dimension
- [Decision](http://127.0.0.1:8773/geometry/idea) — Trust a contrast or escalate
- [Test](http://127.0.0.1:8773/geometry/thesis) — Coverage of specified projections
- [Remaining gap](http://127.0.0.1:8773/geometry/future) — Performance outside conjugacy

## Idea

### A decision a marginal check can miss

A forecasting team may need the total of several latent demands and the difference between two regions. The same posterior approximation can suppress common uncertainty and exaggerate a contrast even when every fitted mean is correct.

### What is already known

Mean-field covariance errors [G1] and shrinkage [G2] are established. The proposed tool audits a declared set of downstream quantities and separates the unavoidable cost of a family restriction from the additional error of fitting it.

### Pilot result

With two parameters, input correlation 0.9 and 50 observations, posterior correlation is about 0.897. The ideal mean-field 95% interval covers roughly 47% for the normalized sum and 99% for the normalized difference under prior-predictive sampling. Full-rank Gaussian VI can exactly represent this target. The fitted version need not attain that optimum.

### Try it

Hold the cell fixed and switch from sum to contrast, then select the independent Gaussian cell. Compare the theoretical width with both optimization seeds. Review raw timing separately from approximation quality.

## Thesis proposal

### MSc · A projection audit before accepting approximate inference

Test whether auditing declared projections identifies five-point coverage shortfalls missed by coordinate-only checks. Proposed target: at least 15 percentage points more sensitivity at the same 5% false alarm rate on unseen covariance structures. Gaussian identities are known controls, not a new algorithm.

### Independent evaluation

Use independent covariance designs as the replication unit. Split by matrix family. Include diagonal, block, sparse and rotated spectra. Define audited projections before fitting. Compare default and tuned budgets. Use paired differences with matrix-cluster resampling. Require Monte Carlo SE below one point per primary coverage estimate, planning at least 2,501 independent datasets for worst-case binomial precision.

### Compute and stopping

Fit all three methods repeatedly on the same datasets with separate data and optimizer seeds. Randomize fit order, separate setup and steady-state costs, measure memory and flag all failures. Report the proportion passing accuracy and time constraints jointly. Do not infer a complexity law from one timing per cell [G3].

### PhD · Reliable decisions outside the Gaussian family

Study bounds for a finite collection of task-specific projections in nonconjugate models. Benchmark on held-out posterior families [G9], against error bounds [G10] and simulation calibration [G8]. Report conditions where a bound is vacuous or the reference is unreliable.

## Methods and assumptions

### Conjugate model

Each vector has mean θ and known equicorrelation S. The prior is standard multivariate normal. With n = 50, precision P = I + n S⁻¹ and mean m = P⁻¹ n S⁻¹ x̄. The observed sample mean is sufficient.

### Variational optimum

Maximizing ELBO minimizes KL(q‖p) at fixed data. For a Gaussian q, the optimum mean is m. Differentiating with respect to a diagonal variance gives (Pjj − 1/Djj)/2, hence Djj = 1/Pjj. The free covariance optimum is P⁻¹. Relative covariance error uses the Frobenius norm divided by the exact covariance norm. No sample-based NUTS KL is claimed.

### Which direction?

Input eigenvalues are a = 1 + (d−1)ρ and b = 1−ρ. Map s to s/(50+s) to obtain A and B. Mean-field variance D = d/(1/A + (d−1)/B). Exact variance at squared sum alignment w is wA + (1−w)B. The ideal mean-field coverage is 2Φ(z√(D / variance))−1. The normalized contrast has w=0, a coordinate has w=1/d, and the normalized sum has w=1.

### Two distinct experiments

The simulation draws the truth from the prior 10,000 times per cell. MCSE refers to that exercise, not optimizer error. Each fitted cell instead uses one fixed truth equally spaced between −0.5 and +0.5. Dimensionality is crossed with only one input correlation. The Gaussian design isolates geometry but does not estimate logistic scaling.

### Shared PyMC protocol

Two independent stochastic seeds per VI family. Each gets 15,000 Adam steps at 0.006 with four objective samples per step. Initial and final loss windows contain 500 steps. A fixed budget does not certify convergence. NUTS uses four sequential chains with 700 warmup and 1,000 retained draws each. The display thins traces only. Timings include possible compilation and exclude downstream summaries.

### Screening rule

Flag any divergence, depth 10 hit, BFMI below 0.3, rank R-hat at least 1.01 or bulk or tail ESS below 400. Report the maximum coefficient mean MCSE. These diagnostics cannot rule out every failure or certify precision of a specific tail.

### Flagged comparison

The primary 25-dimensional NUTS fit failed the R-hat screen. A separate longer run used 1,500 warmup and 3,000 retained draws per chain with target acceptance 0.95. Neither supersedes the exact Gaussian reference.

## Future work

### 1 · Proposal weeks 1–2

Lock estimands and decide what coverage loss is tolerable. Add correlated blocks and transformations. Test the independence identity and compare repeated timing budgets.

### 2 · Weeks 3–4

Repeat optimizer and sampler fits across datasets, extending the fixed-n dimension sweep to logistic regression. Keep the first failed chains in the denominator.

### 3 · Weeks 5–6

Build an accuracy–time frontier with peak memory. External validation and a paired manuscript analysis precede publication. Defer the optional mixture study until mode diagnostics are feasible.

## Evidence review · 2026-12-31

Plan §§7–10,12–13,20. [Gaussian theory](https://proceedings.mlr.press/v216/margossian23a.html)

Direction changes coverage despite identical optimal means. Simulations draw from the prior. Fitted comparisons use fixed generating coefficients. The two designs answer different questions.

The design came from a private research plan. The formulas and results here can be assessed without that document.

Targeted search, 31 December 2026. Queries included the following exact strings. We screened primary records, abstracts, repository metadata and methods documentation for relevance and contradictory findings. This is not a systematic review. Full-text quality appraisal, forward citations and a new novelty search are required before manuscript submission.

- Margossian Saul 2023 shrinkage delinkage mean field Gaussian variational approximation PMLR
- site:jmlr.org Giordano covariance robustness variational bayes
- site:proceedings.mlr.press Yao Yes but did it work variational
- site:proceedings.mlr.press Huggins validated variational bounds
- Ko provably scalable black box VI structured variational families 2024 proceedings
- Bayesian variational inference posterior benchmarks posteriorDB automated evaluation VI Welandawe fooling

This targeted review is preliminary. Repeat the literature search, document exclusions and confirm data rights before claiming novelty or preparing a submission.

## References

- **G1** · Giordano, Broderick & Jordan · JMLR 2018. [Covariances, Robustness, and Variational Bayes](https://www.jmlr.org/papers/v19/17-670.html). Prior work on covariance estimation and linear response.
- **G2** · Margossian & Saul · UAI 2023. [The Shrinkage-Delinkage Trade-off](https://proceedings.mlr.press/v216/margossian23a.html). Nearest theoretical precedent for factorized Gaussian shrinkage.
- **G3** · Ko et al. · ICML 2024. [Provably Scalable Black-Box Variational Inference with Structured Variational Families](https://proceedings.mlr.press/v235/ko24d.html). Scaling results under stated assumptions.
- **G4** · Kucukelbir et al. · JMLR 2017. [Automatic Differentiation Variational Inference](https://jmlr.org/papers/v18/16-107.html). Gaussian ADVI and unconstrained parameterizations.
- **G5** · Hoffman & Gelman · JMLR 2014. [The No-U-Turn Sampler](https://jmlr.org/papers/v15/hoffman14a.html). How Hamiltonian trajectory lengths adapt.
- **G6** · Vehtari et al. · Bayesian Analysis 2021. [Rank-normalization, folding, and localization](https://doi.org/10.1214/20-BA1221). Rank R-hat, ESS and practical convergence checks.
- **G7** · Yao et al. · ICML 2018. [Yes, but Did It Work? Evaluating Variational Inference](https://proceedings.mlr.press/v80/yao18a.html). Diagnostic alternatives to inspecting a stable loss alone.
- **G8** · Talts et al. · preprint 2018. [Validating Bayesian Inference Algorithms with Simulation-Based Calibration](https://arxiv.org/abs/1804.06788). Prior simulation. This pilot measures coverage, not a full rank-histogram SBC experiment.
- **G9** · Magnusson et al. · AISTATS 2025. [posteriordb](https://proceedings.mlr.press/v258/magnusson25a.html). Existing benchmark and candidate external cases.
- **G10** · Huggins et al. · AISTATS 2020. [Validated Variational Inference via Practical Posterior Error Bounds](https://proceedings.mlr.press/v108/huggins20a.html). Formal error-bound alternative.
