# Coverage map: chapter 6 "The road to production" (p.169-202)

Episodes: 6.1 = `chapter-6-1.astro` (intro, 6.1-6.4, 8 min), 6.2 = `chapter-6-2.astro` (6.5-6.8.4, 7 min), 6.3 = `chapter-6-3.astro` (6.8.5-6.8.9, 4 min), 6.4 = `chapter-6-4.astro` (6.9-6.10, 5 min), 6.5 = `chapter-6-5.astro` (6.11-6.14, Summary, 6 min).
Book page = PDF page - 28. Titles and page ranges only; key points are our own one-line paraphrases.
Run notes: none. Owner's decision 2026-12-03: nothing with kubectl, Docker Desktop's Kubernetes, the Azure portal/CLI, AKS or ACR was run on this machine. Told from the book and checked against current official docs: `.reads-src/bootstrapping-microservices/ch06-web-check.md` (copy of the verifier's web-check). Each episode with such parts says so in its tone line and carries a `RUN-PENDING` comment; what to run later is in the chapter's gpu-rows list.

## Sections

| Section | Pages | Where it is taught (episode + h2) | Status |
|---|---|---|---|
| Chapter intro | p.169 | 6.1 "ขึ้น production ให้เร็ว ตอนแอปยังเล็ก" (three chapters, three tools: ch6 Kubernetes, ch7 Terraform, ch8 GitHub Actions; hardest chapters) | taught |
| 6.1 New tools | p.170 | 6.1 "Kubernetes กับเครื่องมืออีกสองตัว" (table 6.1 with book versions + current versions from web-check) | taught |
| 6.2 Getting the code | p.170 | 6.1 "Kubernetes กับเครื่องมืออีกสองตัว" (chapter-6 repo, example-1/example-2) | brief |
| 6.3 Going to production | p.170-171 | 6.1 "ขึ้น production ให้เร็ว ตอนแอปยังเล็ก" (definition, feedback, easiest while small; สมมุติ ten-services case) | taught |
| 6.4 Hosting microservices on Kubernetes | p.171-172 | 6.1 "บทนี้ขึ้นแค่เซอร์วิสเดียว" (one service, video baked, ch10 full app, figures 6.1/6.2 redrawn as one, registry/push/pull reminder) + "Kubernetes กับเครื่องมืออีกสองตัว" (CNCF note, orchestration, Compose vs Kubernetes) | taught |
| 6.4.1 Why Kubernetes? | p.172-173 | 6.1 "ทำไมต้อง Kubernetes" (lock-in, transferable, standard, complexity vs managed, Docker Desktop bundle, open source, scaling ch11-12, API for ch8) | taught |
| 6.4.2 Pods, nodes, and containers | p.173-174 | 6.1 "โหนด พ็อด คอนเทนเนอร์" (node/pod glossed, one node, ch12, sidecar, pod=container simplification; figures 6.3/6.4 redrawn as one) | taught |
| 6.4.3 Pods, deployments, and services | p.174-176 | 6.1 "Deployment คอยเปิดใหม่ Service คอยให้ชื่อ" (lone pod problem, Deployment, Service DNS (delivers the 5.2 promise), replicas; figures 6.5/6.6 redrawn as one) | taught |
| 6.5 Enabling your local Kubernetes instance | p.176-177 | 6.2 "เปิด Kubernetes ใน Docker Desktop" (book steps + current UI: Create cluster, kubeadm/kind, Reset cluster; reset uses; turn off; figures 6.7/6.8 are screenshots, told in prose) | taught |
| 6.6 Installing the Kubernetes CLI | p.178 | 6.2 "kubectl รีโมตของคลัสเตอร์" (pronunciation in the 6.1 gloss, Linux install, kubectl version, --short removed, sample output, connection error) | taught |
| 6.7 Project structure | p.178-179 | 6.2 "build อิมเมจ แต่ยังไม่ต้อง push" (files, deploy.yaml the only new one, scripts dir name arbitrary; figure 6.9 in prose) | taught |
| 6.8 Deploying to the local Kubernetes instance | p.179 | 6.2 opening + "build อิมเมจ แต่ยังไม่ต้อง push" | brief |
| 6.8.1 Building the image for the microservice | p.179-180 | 6.2 "build อิมเมจ แต่ยังไม่ต้อง push" (command, same as ch3, version tag) | taught |
| 6.8.2 No container registry needed (yet) | p.180 | 6.2 "build อิมเมจ แต่ยังไม่ต้อง push" (single-node cluster sees local images, worded per web-check.md Items list, item 8) | taught |
| 6.8.3 Creating configuration for deployment to a local Kubernetes instance | p.180-182 | 6.2 "deploy.yaml สองส่วน" (now also apiVersion/kind/metadata/spec) + h3 "Deployment พ็อด และ Service ผูกกันด้วย label" + h3 "ทางที่คำขอเดินเข้าไปถึงเซอร์วิส" (listing 6.1, ---, template, Never, env, versions ch8, labels figure 6.10 redrawn, ClusterIP default, NodePort range, port path figure (ours), exposure warning) | taught |
| 6.8.4 Connecting kubectl to local Kubernetes | p.183-184 | 6.2 "ต่อ kubectl ให้ถูกคลัสเตอร์" (context, three config commands, get pods, kube-system namespace, --help) | taught |
| 6.8.5 Deploying a microservice to local Kubernetes | p.184-185 | 6.3 "kubectl apply" (apply, outputs from the book, pod name suffix, get deployments/services, port column, ch11 debugging) | taught |
| 6.8.6 Testing the locally deployed microservice | p.185 | 6.3 "เปิดดูวิดีโอ แล้วลองรอบใหม่" (localhost:30000/video, port troubleshooting, update loop figure (ours)) | taught |
| 6.8.7 Deleting the deployment | p.185-186 | 6.3 "ลบทิ้งเมื่อเลิกเล่น" (delete -f, Reset) | taught |
| 6.8.8 Why not use local Kubernetes for development? | p.186-187 | 6.3 "ทำไม Davis ไม่ใช้ Kubernetes ในเครื่องตอนพัฒนา" (four reasons, Kubernetes Compose remark, laptop vs desktop; delivers the 4.1 promise) | taught |
| 6.8.9 What have we achieved? | p.187 | 6.3 "ยังแค่คล้าย production" (production-like) | brief |
| 6.9 Creating a managed Kubernetes cluster in Azure | p.187-190 | 6.4 "อะไรต้องเพิ่มเมื่อขึ้นคลาวด์" + "คลิกสร้างคลัสเตอร์บนหน้าเว็บอาชัวร์" (seven book steps, current portal differences, credit/card warning, Free tier pricing from web-check, Connect button; figures 6.11-6.14 are portal screenshots, steps given as a list) | taught |
| 6.10 Working with the Azure CLI | p.191 | 6.4 "ลงอาชัวร์ CLI แล้ว login" (why the CLI) | brief |
| 6.10.1 Installing the Azure CLI | p.191 | 6.4 "ลงอาชัวร์ CLI แล้ว login" (az --version, 2.51.0 vs 2.94.0) | brief |
| 6.10.2 Authenticating the Azure CLI | p.191-192 | 6.4 "ลงอาชัวร์ CLI แล้ว login" (az login, device code, current WAM/MFA/subscription pick, account show/list/set, isDefault, employer warning) | taught |
| 6.10.3 Connecting kubectl to Kubernetes | p.192-193 | 6.4 "ต่อ kubectl เข้าคลัสเตอร์บนอาชัวร์" (get-credentials, contexts figure (ours), kube-system differs) | taught |
| 6.11 Deploying to the production cluster | p.193 | 6.5 opening (cloud nodes cannot see local images) | brief |
| 6.11.1 Now we need a container registry | p.193 | 6.5 "ส่งอิมเมจขึ้น registry" (reuse the ch3 registry) | brief |
| 6.11.2 Publishing the image to the container registry | p.193-194 | 6.5 "ส่งอิมเมจขึ้น registry" (build/tag/login/push, the dot, tag mistakes, versions, az acr login per web-check) | taught |
| 6.11.3 Connecting the container registry to the Kubernetes cluster | p.194-195 | 6.5 "ให้คลัสเตอร์ดึงจาก registry ได้เอง" (attach-acr, pre-authenticate, security caveat ch12, ErrImagePull/ImagePullBackOff, Owner role per web-check) | taught |
| 6.11.4 Creating a configuration for deployment to Kubernetes | p.195-196 | 6.5 "deploy.yaml ฉบับขึ้นจริง ต่างกันสามจุด" (diff of listings 6.1/6.2, IfNotPresent + moved-tag caution from the k8s docs, LoadBalancer risk, two-configs reason) | taught |
| 6.11.5 Deploying the microservice to Kubernetes | p.196-197 | 6.5 "deploy แล้วหาที่อยู่ IP" (same apply, get x3, ch11) | taught |
| 6.11.6 Testing the deployed microservice | p.197-198 | 6.5 "deploy แล้วหาที่อยู่ IP" (EXTERNAL-IP, book IP, pending first, auto node port, overview figure (ours, from 6.2); figure 6.15 told in prose: gateway the only LoadBalancer in ch10; do not expose, ch11) | taught |
| 6.11.7 Deleting the deployment | p.198-199 | 6.5 "เก็บกวาด" (delete -f, increment versions) | brief |
| 6.11.8 Destroying your infrastructure | p.199 | 6.5 "เก็บกวาด" (portal Delete, All Resources, registry, current docs: delete the resource group, ch7 Terraform) | taught |
| 6.11.9 What have we achieved? | p.199 | 6.5 "ปิดบท" (close to production, next: automation; moved from "เก็บกวาด" by the fixer) | brief |
| 6.12 Azure CLI tool review | p.199-200 | 6.5 "ทบทวนคำสั่ง" (table 6.2 retold) | taught |
| 6.13 Kubectl review | p.200-201 | 6.5 "ทบทวนคำสั่ง" (table 6.3 retold) | taught |
| 6.14 Continue your learning | p.201 | 6.5 "ปิดบท" + expander "เกร็ด: อ่านต่อที่ไหน" (four books, docs) | expander |
| Summary | p.201-202 | 6.5 "ปิดบท"; every summary bullet is taught in 6.1-6.5 above, not restated | brief |

## Key points per section (plain words, as a reader would say them after reading)

### Intro, 6.1-6.4 (p.169-176) -> 6.1
- Going to production = putting the app where customers use it; do it early (feedback, easiest while small). -> 6.1 h2 1
- This chapter deploys one service (video-streaming of ch.3), first locally, then on Azure; the full app is ch.10. -> 6.1 h2 2 + figure
- Kubernetes: container orchestration from Google, now CNCF; avoids vendor lock-in, skill transfers, managed clusters are easy, has an API for ch.8. -> 6.1 h2 3
- Cluster > nodes (VMs) > pods > containers; in this book one pod = one container = one service. -> 6.1 h2 4 + figure
- A Deployment replaces crashed/hung pods from its template; a Service gives a DNS name and can expose the service; replicas scale (ch.11-12). -> 6.1 h2 5 + figure

### 6.5-6.8.4 (p.176-184) -> 6.2
- Docker Desktop ships a local Kubernetes: enable it, Reset to wipe, turn it off after. -> 6.2 h2 1
- kubectl is the CLI; `kubectl version` (no --short today). -> 6.2 h2 2
- Build with a version tag; the local single-node cluster needs no registry (imagePullPolicy Never). -> 6.2 h2 3
- deploy.yaml = Deployment + Service split by ---; labels/selectors tie them; nodePort 30000 -> port 80 -> targetPort 4000; ClusterIP is the default. -> 6.2 h2 4 + two figures
- Contexts decide which cluster kubectl talks to; check with current-context, test with get pods. -> 6.2 h2 5

### 6.8.5-6.8.9 (p.184-187) -> 6.3
- kubectl apply creates what the file describes; get pods/deployments/services show it; pod names carry a random suffix. -> 6.3 h2 1
- Test at localhost:30000/video; each new version needs a new tag AND a file edit (ch.8 automates). -> 6.3 h2 2 + figure
- kubectl delete -f removes all three; Reset is faster after many experiments. -> 6.3 h2 3
- Davis keeps Compose for development: many apply runs, project switching, configs differ anyway, heavy on laptops. -> 6.3 h2 4

### 6.9-6.10 (p.187-193) -> 6.4
- A managed AKS cluster is a few clicks in the portal: Free Trial subscription, resource group, name, region, cheapest VM, one node; it costs credits. -> 6.4 h2 2
- The Azure CLI: az login, check/set the subscription (not your employer's). -> 6.4 h2 3
- az aks get-credentials adds a context; the same kubectl commands now reach the cloud cluster. -> 6.4 h2 4 + figure

### 6.11-6.14, Summary (p.193-202) -> 6.5
- The cloud cluster cannot see local images: build, tag, login, push to the registry. -> 6.5 h2 1
- az aks update --attach-acr lets the cluster pull without credentials in the YAML; missing it gives ErrImagePull/ImagePullBackOff. -> 6.5 h2 2
- The production YAML differs in three places: registry image, IfNotPresent, LoadBalancer (public, risky). -> 6.5 h2 3
- EXTERNAL-IP from get services is where to browse; later only the gateway is public (ch.10). -> 6.5 h2 4 + figure
- Delete the deployment and the cluster (or the resource group) to stop paying; ch.7 rebuilds with Terraform. -> 6.5 h2 5
- Review tables of az and kubectl commands. -> 6.5 h2 6

## Up-to-date notes stated in the episodes (ch06-web-check.md, "What a writer must say")
1 --short removed -> 6.2 · 2 Docker Desktop Create cluster / Reset cluster -> 6.2 · 3 versions (az 2.94; AKS version table now reaches 1.37, softened by the fixer because 1.32-1.34 are past end of life on 2026-12-03) -> 6.1, 6.4 · 4 portal screens differ -> 6.4 · 5 az login on Windows / subscription pick / MFA -> 6.4 · 6 ACR admin user off, az acr login -> 6.5 · 7 attach-acr needs Owner -> 6.5 · 8 LoadBalancer public, delete the resource group -> 6.5 · 9 Free tier: nodes bill, credits unconfirmed -> 6.4.

## Run status
Nothing in this chapter was run (owner's decision 2026-12-03). Episodes 6.2-6.5 carry the tone line and a RUN-PENDING comment; what to run later is in the chapter's gpu-rows list (4 rows).
