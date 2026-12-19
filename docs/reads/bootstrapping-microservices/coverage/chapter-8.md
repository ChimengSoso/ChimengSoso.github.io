# Coverage map: chapter 8 "Continuous deployment" (p.232-265)

Episodes: 8.1 = `chapter-8-1.astro` (intro, 8.1-8.6, p.232-239, 5 min), 8.2 = `chapter-8-2.astro` (8.7-8.7.11, p.239-247, 5 min), 8.3 = `chapter-8-3.astro` (8.8-8.9.3, p.247-255, 6 min), 8.4 = `chapter-8-4.astro` (8.9.4-8.10, Summary, p.255-265, 8 min).
Book page = PDF page - 28. Titles and page ranges only; key points are our own one-line paraphrases.
Run notes: none. Owner's decision 2026-12-03: no GitHub Actions workflow, fork, registry push, az/kubectl against a cluster, or act was run on this machine. Told from the book and checked against current official docs: `.reads-src/bootstrapping-microservices/ch08-web-check.md` (copy of the verifier's web-check). Every episode says so in its tone line and carries a `RUN-PENDING` comment; what to run later is in the chapter's gpu-rows list (7 rows).

## Sections

| Section | Pages | Where it is taught (episode + h2) | Status |
|---|---|---|---|
| Chapter intro | p.232-233 | 8.1 opening + "เครื่องมือใหม่หนึ่งตัว และโค้ดสาม repo" (reap ch6-7, example 3 needs ch3/ch6, skip if happy with manual, feel the pain first) | taught |
| 8.1 New tool | p.233 | 8.1 "เครื่องมือใหม่หนึ่งตัว..." (GitHub Actions glossed, version N/A because it is a web service) | taught |
| 8.2 Getting the code | p.233 | 8.1 same h2 (three repos example-1..3, why separate) | taught |
| 8.3 Running the examples in this chapter | p.233-235 | 8.1 same h2 (fork glossed, sign up, Fork button, enable workflows + current docs on forks, clone own fork, code runs in the cloud) | taught |
| 8.4 What is continuous integration? | p.235-236 | 8.1 "CI: เตือนตั้งแต่วินาทีที่โค้ดพัง" (สมมุติ five-person team, CI/merge/pull request/linter glossed, tests most important, ch9, success/failed + email, name origin, early warning) + our figure | taught |
| 8.5 What is continuous deployment? | p.236-238 | 8.1 "CD: CI ที่ deploy ต่อให้ด้วย" (CD = CI + deploy, prod or test env, bulletproof/simple/tested, test locally first, "shell script in the cloud", Docker + kubectl; figures 8.3 + 8.4 merged into one figure) | taught |
| 8.5 box: Continuous delivery vs. continuous deployment | p.237-238 | 8.1 "delivery กับ deployment ย่อว่า CD เหมือนกัน" (both definitions + สมมุติ two shops) | taught |
| 8.6 Why automate deployment? | p.238-239 | 8.1 "ทำไมต้อง deploy อัตโนมัติ" (four benefits, audit trail glossed, necessity with สมมุติ 20 services, fear of microservices, Docker/Kubernetes built for automation, 6.1 API promise) | taught |
| 8.7 An introduction to automation with GitHub Actions | p.239 | 8.2 opening | brief |
| 8.7.1 Why GitHub Actions? | p.239 | 8.2 "ทำไมเล่มเลือก GitHub Actions" (Bitbucket, GitLab, Travis CI, CircleCI, YAML, learn one learn all, lives with code, custom actions, Davis in production, free + current billing docs) | taught |
| 8.7.2 What is a workflow? | p.239-240 | 8.2 "workflow, job, step และ runner" (workflow vs pipeline wording, job/step/runner glossed, events, advanced features not used; figure 8.5 redrawn with example-1) | taught |
| 8.7.3 Creating a new workflow | p.240-241 | 8.2 "เริ่มจากแม่แบบก็ได้" (Get Started page, New Workflow, Choose a Workflow, search Node.js, other languages; figure 8.6 told in prose) | taught |
| 8.7.4 Example 1 overview | p.242 | 8.2 "example-1: สคริปต์บรรทัดเดียว" (two files, .github/workflows; figure 8.7 told in prose) | taught |
| 8.7.5 The "Hello World" shell script | p.242-243 | 8.2 same h2 (listing 8.1, ./index.sh, WSL2, executable glossed, chmod +x vs git update-index --chmod=+x, why the runner needs it, script only to make the point) | taught |
| 8.7.6 The "Hello World" workflow | p.243 | 8.2 "อ่าน hello-world.yaml ทีละท่อน" (listing 8.2 line by line, branch/checkout glossed, runner starts empty, uses = action; current checkout @v7 and ubuntu-latest = 26.04 + pin advice) | taught |
| 8.7.7 Invoking commands inline | p.243-244 | 8.2 "เขียนคำสั่งตรง ๆ ในไฟล์ก็ได้" (inline step, run: \|, several steps; scripts pay off later) | taught |
| 8.7.8 Triggering a workflow by code change | p.244-245 | 8.2 "push แล้วไปดูที่แท็บ Actions" (fork, clone, enable, hello computer, commit, push, terminal shows nothing) | taught |
| 8.7.9 Workflow history | p.245-246 | 8.2 same h2 (Actions tab, status + output recorded, Davis's two runs, first failed (answered in 8.4), output Hello world!; figures 8.8/8.9 told in prose; Davis's public history link not repeated) | taught |
| 8.7.10 Triggering a workflow through the UI | p.246-247 | 8.2 "กดปุ่มรันเองก็ได้" (Run Workflow dropdown + button, same as push, useful for config changes; docs: file must be on default branch) | taught |
| 8.7.11 What have we achieved? | p.247 | 8.2 last paragraph ("my job is done" joke, build in ch3, deploy in ch6) | brief |
| 8.8 Implementing continuous integration | p.247 | 8.3 "CI ใช้แค่สองคำสั่ง" (CI useful in its own right) | brief |
| 8.8.1 Example 2 overview | p.247-248 | 8.3 same h2 (files of example-2 from figure 8.11, why no shell script) | taught |
| 8.8.2 A workflow for automated tests | p.248-249 | 8.3 same h2 (listing 8.3, setup-node glossed, cache npm, npm ci + deterministic glossed, book's "ignoring package.json" corrected per npm docs in expander, npm test, other languages via templates, Node 18 EOL + setup-node @v7, break a test on purpose) | taught |
| 8.8.3 What have we achieved? | p.249 | 8.3 same h2, fork-and-try paragraph (every push tested) | brief |
| 8.9 Continuous deployment for a microservice | p.249 | 8.3 "example-3: ของใหม่คือสคริปต์" opening | brief |
| 8.9.1 Example 3 overview | p.249-250 | 8.3 same h2 (figure 8.12 as a text tree, Dockerfile-prod, scripts, kubernetes/deploy.yaml, workflow file of the same name) | taught |
| 8.9.2 Templating our deployment configuration | p.250-252 | 8.3 "เว้นช่องใน deploy.yaml ให้ envsubst เติม" (6.2/6.3 promise, registry and version not hardcoded with สมมุติ 20 repos, env vars, template + envsubst glossed, figure 8.13 redrawn, practise by hand first, export + envsubst, registry from 3.4 or 7.4) | taught |
| 8.9.3 Manual deployment precedes automated deployment | p.252-255 | 8.3 "ทำมือให้ได้ก่อน แล้วค่อยให้เครื่องทำ" (rule, scripts as scaffolding, remote debugging harder, ch11, need a cloud target, registry URL/username/password) + "สคริปต์ build, push และ deploy" (why three scripts, table of scripts and variables, listings 8.4-8.6, docker image list, chmod, --password-stdin and 3.4 promise (first half), -f -, static vs generated file, fix problems now, delete.sh + book's ./script typo) | taught |
| 8.9.4 A workflow to deploy our microservice | p.255-256 | 8.4 "workflow ที่ deploy" (listing 8.7, same three scripts, the two new things; our figure of secrets/sha -> env -> five steps -> registry/cluster) | taught |
| 8.9.5 Authenticating kubectl | p.257-258 | 8.4 "ให้ kubectl บน runner เข้าคลัสเตอร์ได้" (az login, get-credentials, ~/.kube/config, keep it safe, Windows/WSL2 path, one cluster only + get-contexts, Base64 glossed + not encryption, kubeconfig.txt; back up before deleting the config (book: "might want to delete"), base64 wraps at 76 cols / -w 0; Entra ID + kubelogin in expander "เกร็ด: ถ้าคลัสเตอร์ใช้ Microsoft Entra ID") | taught |
| 8.9.6 Installing and configuring kubectl | p.258 | 8.4 "action สำเร็จรูปติดตั้ง kubectl ให้" (custom action glossed, Marketplace, kubectl-version, base64-kube-config; action still exists, 1.24 EOL 2023-07-28, 1.35-1.37 supported, third-party trust note) | taught |
| 8.9.7 Environment variables from GitHub secrets | p.258-259 | 8.4 "ค่าลับมาจาก GitHub secrets" (secrets glossed, env block, two reasons: reuse and not leaking, 3.4 promise second half) | taught |
| 8.9.8 Environment variables from GitHub context variables | p.259 | 8.4 "เลขรุ่นมาจาก github.sha" (context variable + commit hash glossed, สมมุติ 3f9a2c, 3.2/6.2 promise, tag-based alternative, more context info, long docs joke) | taught |
| 8.9.9 Adding GitHub secrets | p.259-261 | 8.4 "ใส่ secret สี่ตัว" (figure of env vs with moved here, org vs repo + environment level per docs, current docs UI path, never viewable, password manager, table of four secrets, admin user off by default + az acr login (agrees with 6.5/7.4) + service principal for unattended push per Microsoft docs, fail first on purpose, "good chance it fails"; figures 8.14/8.15 told in prose) | taught |
| 8.9.10 Debugging your deployment pipeline | p.262-263 | 8.4 "เมื่อ pipeline ล้ม" (push-and-wait loop, expect failures, read the error, Hello world Permission denied (fig 8.16 told in prose), research, reproduce locally, compare env/secrets, ls/pwd/cd/cat with สมมุติ + debug step example, each run is a new shell so cd does not carry over, ch11) | taught |
| 8.9.10 box: Running a workflow locally | p.263 | 8.4 expander "เกร็ด: รัน workflow บนเครื่องตัวเองด้วย act" (act glossed, Linux, -W, needs Docker, flag unchecked) | expander |
| 8.9.11 Deploying directly to production is dangerous | p.263-264 | 8.4 "deploy จาก main ตรง ๆ อันตราย" (สมมุติ Friday merge, main = integration, ch12 two branches, branch protection glossed inline, manual gateway, mistakes and malicious changes) | taught |
| 8.9.12 What have we achieved? | p.264 | 8.4 "ทบทวน" first paragraph (callback to 1.1's magic promise, magic but understood, book's "tested then deployed" holds only once CI is joined (listing 8.7 has no test step, also said in "workflow ที่ deploy"), scripts reusable, ch12) | brief |
| 8.10 Continue your learning | p.264 | 8.4 expander "เกร็ด: อ่านต่อที่ไหน" (Grokking Continuous Delivery, GitHub Actions Quickstart + Understanding GitHub Actions) | expander |
| Summary | p.264-265 | 8.4 "ทบทวน" (table of workflow syntax met in the chapter; every summary bullet is taught in 8.1-8.4 above, not restated) + lead into ch9 (example-2 already has Davis's tests; chapter 9 teaches how to write them) | brief |

## Key points per section (plain words, as a reader would say them after reading)

### Intro, 8.1-8.6 (p.232-239) -> 8.1
- Each example is its own repo; fork it, enable workflows, clone your fork; the pipeline runs in GitHub's cloud. -> 8.1 h2 1
- CI = every push or pull request triggers build/lint/tests on the merged code; failed runs alert the team early. -> 8.1 h2 2 + figure
- CD = CI plus deploy; deploy code must be simple and tested locally; "a shell script run automatically in the cloud". -> 8.1 h2 3 + figure
- Delivery = always deployable, a person may press the button; deployment = every passing change goes out. -> 8.1 h2 4
- Automated deploy saves time and mistakes, gives fast feedback, fades into the background, leaves an audit trail; microservices need it. -> 8.1 h2 5

### 8.7 (p.239-247) -> 8.2
- GitHub Actions is one of many similar YAML services; it lives with the code. -> 8.2 h2 1
- Workflow (YAML) -> jobs -> steps -> commands, run on a runner when an event fires. -> 8.2 h2 2 + figure
- Templates in Choose a Workflow give a start for any language. -> 8.2 h2 3
- Scripts need the executable bit recorded in Git (git update-index --chmod=+x). -> 8.2 h2 4
- hello-world.yaml: on push to main + workflow_dispatch, runs-on ubuntu-latest, checkout first because the runner is empty. -> 8.2 h2 5
- Steps can run commands inline, several lines with run: \|. -> 8.2 h2 6
- After a push, results live in the Actions tab history; workflow_dispatch adds a Run workflow button. -> 8.2 h2 7-8

### 8.8-8.9.3 (p.247-255) -> 8.3
- CI = checkout, setup-node, npm ci, npm test; break a test to see a red run. -> 8.3 h2 1
- npm ci follows package-lock.json exactly and stops if package.json disagrees. -> 8.3 h2 1
- Registry and version go into deploy.yaml from environment variables via envsubst, never hardcoded. -> 8.3 h2 3 + figure
- Automate only what works by hand; test scripts locally against a cloud cluster and registry. -> 8.3 h2 4
- build-image.sh, push-image.sh (--password-stdin), deploy.sh (envsubst \| kubectl apply -f -), delete.sh. -> 8.3 h2 5

### 8.9.4-8.12, 8.10, Summary (p.255-265) -> 8.4
- The deploy workflow runs the same three scripts; env comes from secrets and github.sha. -> 8.4 h2 1 + figure
- kubeconfig for one cluster only, Base64-encoded, stored as the KUBE_CONFIG secret; tale/kubectl-action installs kubectl and loads it. -> 8.4 h2 2-3
- Secrets keep passwords out of code and make the pipeline reusable; github.sha versions every image. -> 8.4 h2 4-5
- Add four secrets under the repo settings; expect the first runs to fail. -> 8.4 h2 6
- Debug by reading the error, reproducing locally, comparing env vars, adding ls/pwd/cat; act runs workflows locally. -> 8.4 h2 7 + expander
- Deploying from main is dangerous; ch12 adds a production branch. -> 8.4 h2 8

## Up-to-date notes stated in the episodes (ch08-web-check.md, "What a writer must say")
1 checkout/setup-node @v7 -> 8.2, 8.3 · 2 Node 18 EOL, use 22/24 -> 8.3 · 3 kubectl 1.24 EOL 2023-07-28, 1.35-1.37 -> 8.4 · 4 ubuntu-latest = 26.04, pin -> 8.2 · 5 secrets screen path -> 8.4 · 6 npm ci does not ignore package.json -> 8.3 · 7 tale/kubectl-action still valid, third-party, Entra ID needs kubelogin -> 8.4 · 8 forks: only scheduled workflows disabled -> 8.1 · extra: free tier for public repos -> 8.2; workflow_dispatch needs file on the default branch -> 8.2; act needs Docker, -W unchecked -> 8.4.

## Forward promises from earlier episodes delivered here
1.1 deploy "fades like magic" -> 8.1 h2 5 · 3.2 automatic version numbers -> 8.4 h2 5 · 3.4:183 login the right way -> 8.3 h2 5 + 8.4 h2 4 · 3.4:227 automate build/push -> 8.3-8.4 · 4.1 shell scripts story -> 8.1 h2 3, 8.2, 8.3 · 6.1 Kubernetes API for automated deploy -> 8.1 h2 5 · 6.2/6.3 version filled in deploy.yaml -> 8.3 h2 3, 8.4 h2 5 · 7.5 "chapter 8 continues" -> 8.1 opening.

## Run status
Nothing in this chapter was run (owner's decision 2026-12-03). Episodes 8.1-8.4 carry the tone line and a RUN-PENDING comment; what to run later is in SCRATCH/bm8/gpu-rows.md (7 rows).

## Notes for continuity (not edited here)
- 9.1 glosses `pipeline` and `continuous integration` again and says chapters 6-8 come later; with chapter 8 now written before it, 9.1's TERMS for CI could drop to plain text (CI is glossed in 8.1, pipeline in 7.4) and its "Davis เขียนบทนี้ต่อจากบทที่ 8" paragraph can point back to 8.3/8.4.
