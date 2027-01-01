# Hidden directions · A guided experiment

**Two estimates have exactly the right means. Their sum gets a 95% interval that covers the truth less than half the time. Their difference gets an interval that almost never misses. What information was lost?**

Imagine measuring two quantities that tend to rise together. Adding them reinforces shared movement. Subtracting them cancels it. A shortcut that treats them as independent can therefore be overconfident about the sum and overly cautious about the difference. Choose the quantity you care about before judging the approximation.

## Get it running

For [guided agent setup](#agent-instructions), open the repository locally and send **`setup`** in chat. You can also use the terminal instructions below.

1. Install [Docker Desktop](https://docs.docker.com/get-docker/) for macOS, Windows or Linux if needed. Open it and wait for the engine to start. A local Linux Docker Engine with the [Compose plugin](https://docs.docker.com/compose/install/) also works. Use Linux containers. Check `docker info` and `docker compose version`. In an agent session, reply **Docker is ready** when prompted.
2. In a terminal at the root of this clone, run `python3 tools/setup.py` with Python 3.9 or newer. On Windows use `py -3 tools/setup.py`. The helper uses the standard library. The first Docker build needs network access to fetch the base image and packages. The study data are already here.
3. Open [the working experiment](http://127.0.0.1:8773/geometry/poc) on the machine running Docker. The helper prints the active links. It checks the service, eight routes, browser assets, in-container unit tests and 4 numerical or categorical examples. The checks verify reproducibility of this snapshot. They cannot validate the scientific hypothesis.

**Docker-only route.** If host Python is unavailable, check that Docker uses a local context and port 8773 is free. Run these commands from this repository. The [Compose startup command](https://docs.docker.com/reference/cli/docker/compose/up/) waits for the health check.

```sh
docker compose up --build -d --wait
docker compose exec -T app python -m unittest -v
```

Confirm [health](http://127.0.0.1:8773/health) returns `{"ok":true}`, inspect the [default JSON](http://127.0.0.1:8773/api/geometry) and run the comparisons below in your browser. Use `docker compose down` in this folder to stop this default instance.

## Your first experiment

Each heading opens a reproducible configuration. Predict the change before following the next link. Values below describe the bundled pilot. If your results differ, record the commit and settings before drawing a conclusion.

### 1. [Add the two coordinates](http://127.0.0.1:8773/geometry/poc)

Keep **2 · 0.90**, **Normalized sum**, **95%** and **Seed A**. Compare analytic mean-field coverage, 47.15%, with the 10,000-dataset simulation, 46.75%. Select **Projected density** to see how much probability mass the narrow curve puts near its center.

### 2. [Take their difference](http://127.0.0.1:8773/geometry/poc?direction=contrast)

Change only **Quantity of interest** to **Pair difference**. Analytic coverage rises to 99.30%. The ideal mean-field standard deviation remains about 0.0615. The exact standard deviation has fallen from 0.1913 to 0.0447.

### 3. [Independent coordinates](http://127.0.0.1:8773/geometry/poc?cell=g2_0)

Reset and set **Dimension · input ρ** to **2 · 0.00**. Analytic coverage returns to 95%. At independence the missing covariance term vanishes.

### 4. [Inspect the 25-dimensional warning](http://127.0.0.1:8773/geometry/poc?cell=g25_60)

Set the design to **25 · 0.60**. Inspect the NUTS traces and diagnostic notice. The primary fit was flagged. The separate, longer sensitivity run passed its screen. Both records matter.

### Make the comparison reproducible

Use **View** to change the chart and the slider to inspect one position at a time. **Download results** saves JSON with parameters. **Export rows · CSV** saves the tabular observations for that run. Save the two results separately. Copy the experiment URL to preserve the analysis settings, then choose **Reset**. Local links work on a machine running this project at the specified port.

## Under the hood

### Derive the discrepancy

Fifty vectors share a mean θ, known equicorrelation matrix S and an identity-covariance normal prior on θ. Posterior precision is P = I + 50 S⁻¹. A fully flexible Gaussian can recover covariance P⁻¹. Minimizing reverse Kullback–Leibler divergence with a diagonal covariance instead gives Dⱼⱼ = 1/Pⱼⱼ. The mean remains exact. Even a perfectly optimized diagonal approximation loses the dependence needed downstream.

For a unit direction v, the exact projected variance is vᵀP⁻¹v and the restricted variance is vᵀDv. At a central interval multiplier z, ideal prior-predictive inclusion equals 2Φ(z√((vᵀDv)/(vᵀP⁻¹v))) − 1. At the default the interval is only about 32% as wide as the exact one. The chart varies alignment with the common sum direction.

### Keep the three comparisons separate

The formula describes an ideal optimum. Prior-predictive simulation draws fresh truths and data and estimates inclusion across replications. The fitted mean-field and full-rank variational methods and No-U-Turn Sampler (NUTS) instead share one observed dataset per design. Their run times include setup. Seed changes probe optimizer sensitivity. Neither those timings nor the 95% label establish a universal performance guarantee.

### Follow a setting through the code

The controls in [public/app.js](public/app.js) call [server.py](server.py) with a limited set of parameters. [lab.py](lab.py) validates the choices, computes the response and returns data for the dashboard. Read `bayes/PROTOCOL.md` for the derivation. `bayes/oracle.py` supplies independent checks, `bayes/fit.py` saves fits and `bayes/recheck.py` preserves the longer run. `geometry` in `lab.py` uses the selected direction, saved moments and `data/calibration.json` to compute the comparison. The browser never starts a new chain.

Read the [data notes](data/README.md), [analysis tests](test_project.py) and [replication instructions](README.md#reproduce-the-analysis) before changing the study. For a small first contribution, make a test that predicts one of the comparisons above before adding a new scenario. Keep the shipped data intact and rerun the tests. Use a separate copy for any offline regeneration.

## What would change the conclusion?

Design an MSc test on withheld covariance families with the directions fixed in advance. Can projection checks detect five-point coverage shortfalls at least 15 percentage points more often than coordinate-only checks at the same 5% false-alarm rate? A smaller gain misses the proposed target. Resample whole designs. A PhD extension could test decision-specific diagnostics for skewed or multimodal posterior distributions.

## Read the evidence

- **G1** · Giordano, Broderick & Jordan · JMLR 2018. [Covariances, Robustness, and Variational Bayes](https://www.jmlr.org/papers/v19/17-670.html). Prior work on covariance estimation and linear response.
- **G2** · Margossian & Saul · UAI 2023. [The Shrinkage-Delinkage Trade-off](https://proceedings.mlr.press/v216/margossian23a.html). Nearest theoretical precedent for factorized Gaussian shrinkage.
- **G4** · Kucukelbir et al. · JMLR 2017. [Automatic Differentiation Variational Inference](https://jmlr.org/papers/v18/16-107.html). Gaussian ADVI and unconstrained parameterizations.

The [full research record](RESEARCH.md) covers the evidence review, assumptions, proposed thesis and references. [HANDOFF.md](HANDOFF.md) records decisions and open questions. From the running application use [Idea](http://127.0.0.1:8773/geometry/idea), [Working POC](http://127.0.0.1:8773/geometry/poc), [Thesis proposal](http://127.0.0.1:8773/geometry/thesis), [References](http://127.0.0.1:8773/geometry/references), [Knowledge](http://127.0.0.1:8773/geometry/knowledge), [Future work](http://127.0.0.1:8773/geometry/future) and the [Knowledge map](http://127.0.0.1:8773/map). Use **Print / save PDF** on a reading page to take a section offline.

## Return tomorrow or troubleshoot

| Goal | Command |
| --- | --- |
| Check prerequisites | `python3 tools/setup.py --check` |
| Start or rebuild | `python3 tools/setup.py` |
| Test a running instance | `python3 tools/setup.py --verify` |
| Stop this instance | `python3 tools/setup.py --stop` |
| Test the guide without Docker | `python3 -m unittest tools.test_setup -v` |

If a different checkout or program owns the default port, leave it running. Use `python3 tools/setup.py --port 18773` and open [this alternate link](http://127.0.0.1:18773/geometry/poc). Substitute 18773 for 8773 in the other URLs and include `--port 18773` on subsequent commands, including `--stop`. This gives the second checkout its own Compose project.

If Docker is unreachable, check `docker context show` and `docker info` in your terminal. A sandbox denial can require local tool approval even with Docker running. A permissions issue on a managed computer may require its administrator. Keep credentials private. For a default-port startup failure inspect `docker compose ps` and `docker compose logs --tail 60 app`. For an alternate port use the same project name with the suffix, for example `docker compose -p anushka-003-geometry-p18773 logs --tail 60 app`. Verify network access if the image build cannot pull packages. Avoid deleting unrelated images or containers.

## Agent instructions

Open the folder containing `compose.yaml` as a local project. Send **`setup`** as your entire chat message. Each entry below points to the same [shared instructions](AGENTS.md). This guide supplies the project-specific commands, example results and research interpretation.

| Client | Project file | How it reaches the guide |
| --- | --- | --- |
| Codex | [AGENTS.md](AGENTS.md) | Reads the project instructions directly |
| [Claude Code](https://code.claude.com/docs/en/memory) | [CLAUDE.md](CLAUDE.md) | Imports the shared instructions with `@AGENTS.md` |
| [Gemini CLI](https://geminicli.com/docs/cli/gemini-md/) | [GEMINI.md](GEMINI.md) | Imports the shared instructions with `@./AGENTS.md` |
| [Cursor](https://cursor.com/docs/context/rules) | [setup.mdc](.cursor/rules/setup.mdc) | An always-applied project rule recognises the chat request |
| [GitHub Copilot](https://docs.github.com/en/copilot/how-tos/configure-custom-instructions/add-repository-instructions) | [copilot-instructions.md](.github/copilot-instructions.md) | Repository instructions direct an agent to this guide |

For optional [model and effort routing](README.md#choose-a-model-and-effort-for-each-task), send `router on` before your next task and `router off` when finished. Keep the hidden `.agents`, `.codex`, `.cursor` and `.github` directories when moving the project.

Start a fresh session after updating. If automatic instructions are disabled or the shortcut is missed, paste this request.

> Read AGENTS.md and follow SETUP.md for this project. Explain the research, check Docker, start and test the app, then give me the local URL and walk me through the examples.

If asked to install or start Docker, do so on the computer that will run the app and reply **Docker is ready** in the same chat. A remote session's loopback address belongs to that remote environment. For a local launch without agent access, follow the [manual quick start](README.md#manual-quick-start).
