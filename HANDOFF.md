# 003 · Hidden directions

2026-12-31 · bayesian-inference · Exploratory pilot · No thesis commitment

## Which downstream quantities need a richer covariance model?

With d=2, n=50 and input correlation .9, the optimal mean-field sum interval covers about 47% under prior simulation and the contrast about 99%. At independence the difference disappears. Full covariance can represent the exact result, but fitted and optimal solutions differ.

## Next step

Lock a projection set and rerun fitting costs on independent data, with a five-point coverage deficit as the candidate failure threshold. Keep the flagged 25-D primary and its longer check separate.

## Developer handoff

[Experiment](http://127.0.0.1:8773/geometry/poc) · [Thesis](http://127.0.0.1:8773/geometry/thesis) · [References](http://127.0.0.1:8773/geometry/references) · [Map](http://127.0.0.1:8773/map)

Read the [research record](RESEARCH.md) for hypotheses, analysis limits, references and next tests. This exploratory pilot has no confirmed publication or deployment approval.

## Decision log

- 2026-12-31 · A supplied Bayesian research plan motivated this study. The fitted pilot is exploratory. Keep analytic results separate from finite optimization and simulation results.
- 2026-12-31 · The owner requested independent project repositories grouped by topic. Preserved this study’s original ID, evidence and limitations. The project now runs on loopback port 8773.
- 2026-12-31 · Added the Codex `setup` prompt and a guided Docker experiment. The helper checks local prerequisites, runs the analysis tests and compares 4 scenarios against the bundled pilot. The research assumptions and next study remain unchanged.
