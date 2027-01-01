# Beyond Approximation · pilot protocol

Design recorded 31 December 2026 before running the fitted comparisons. This is an exploratory protocol, not a registration. Source is the supplied plan, sections 7–13, 19 and 20.

## 003 · Which uncertainty is lost?

Let n=50 vectors have known equicorrelation matrix S with unit diagonal and off-diagonal r. Use θ ~ N(0,I). Completing the square gives precision P=I+n S⁻¹, covariance V=P⁻¹ and mean m=V n S⁻¹ x̄. The sufficient statistic x̄ has covariance S/n conditional on θ. For q=N(u,D), KL(q||p) equals half of tr(PD)+(u−m)ᵀP(u−m)−d−log|P|−log|D|. Optimizing the mean gives u=m. For diagonal D the derivative in element j is (Pjj−1/Djj)/2, with positive curvature. Thus Djj=1/Pjj. Free positive definite D attains zero KL at V. This distinguishes the best attainable approximation from a finite optimizer run.

The common direction has observation eigenvalue a=1+(d−1)r. Any orthogonal contrast has b=1−r. Map each eigenvalue s to s/(n+s) to obtain the posterior eigenvalues A,B. Marginal variance is (A+(d−1)B)/d. Factor variance is d/(1/A+(d−1)/B). For a unit projection with squared common-direction loading w, target variance is wA+(1−w)B. Prior-predictive interval inclusion is 2Φ(z sqrt(factor/target))−1. Compare the first coordinate, normalized sum and normalized first-pair difference. Never equate fixed-truth coverage with this prior average. Evaluate interval widths, covariance discrepancy and exact KL, and test the identity against simulations.

Fit PyMC on one common dataset per cell with data seeds independent of inference seeds. For d=2 sweep r=0,.3,.6,.9. At r=.6 increase d to 5,10,25,50. Compare estimates with the analytic posterior. Record wall time and parameter count separately. Single-fit timings include compilation when needed and cannot establish scaling.

## Implementation gates

Use four chains, 700 tuning and 1,000 retained draws each. Flag any divergence, max depth hit, min BFMI below 0.3, maximum rank R-hat ≥1.01 or minimum bulk/tail ESS below 400. These screens are necessary checks for this pilot, never a proof. Compare NUTS against an independent reference even if screens pass. Record mean MCSE. Use the same fixed 15,000 ADVI steps for both variational families with two seeds. Retain losses and fitted moments. Report instability and no convergence claim. Evaluate all common fitted parameters before projection. Keep raw draws separate. Timing includes fit setup and tuning, excludes later summaries. No universal winner or novel algorithm is hypothesized.
