# Coverage map: chapter 7 "Infrastructure as code" (p.203-231)

Episodes: 7.1 = `chapter-7-1.astro` (intro, 7.1-7.7.3, 5 min), 7.2 = `chapter-7-2.astro` (7.8-7.8.6, 4 min), 7.3 = `chapter-7-3.astro` (7.8.7-7.8.9, 4 min), 7.4 = `chapter-7-4.astro` (7.9-7.10.2, 4 min), 7.5 = `chapter-7-5.astro` (7.11-7.15, Summary, 5 min).
Book page = PDF page - 28. Titles and page ranges only; key points are our own one-line paraphrases.
Run notes: none. Owner's decision 2026-12-03: nothing with Terraform, the Azure CLI, AKS, ACR or kubectl was run on this machine. Told from the book and checked against current official docs: `.reads-src/bootstrapping-microservices/ch07-web-check.md` (copy of the verifier's web-check). Every episode says so in its tone line and carries a `RUN-PENDING` comment; what to run later is in the chapter's gpu-rows list (12 rows).

## Sections

| Section | Pages | Where it is taught (episode + h2) | Status |
|---|---|---|---|
| Chapter intro | p.203-204 | 7.1 opening (portal clicks in ch3/ch6 vs code; hardest chapter, can skip to ch8) | taught |
| 7.1 New tool | p.204 | 7.1 "เขียนโค้ดแทนการคลิก" (table: Terraform 1.5.6 book vs 1.17.3 now) | taught |
| 7.2 Getting the code | p.204 | 7.1 "เขียนโค้ดแทนการคลิก" (chapter-7 repo, example-1 to 4) | brief |
| 7.3 Prototyping our infrastructure | p.204-205 | 7.1 "เขียนโค้ดแทนการคลิก" (run locally, results in the cloud, prototype glossed; figure 7.1 merged into our figure) | taught |
| 7.4 Infrastructure as code | p.205-206 | 7.1 "เขียนโค้ดแทนการคลิก" (repeatable, executable documentation with สมมุติ wiki case, declarative recalled from 1.2, code in Git; figure 7.2 merged into our figure) | taught |
| 7.5 Authenticate with your Azure account | p.206 | 7.1 "login แล้วเลือกรุ่น Kubernetes" (az login as in 6.4) | brief |
| 7.6 Which version of Kubernetes? | p.206-207 | 7.1 "login แล้วเลือกรุ่น Kubernetes" (get-versions JSON vs table, sample output, pick newest, 1.27 gone, 1.35-1.37 today, omit version option, Docker Desktop lags, backward compatible) | taught |
| 7.7 Creating the infrastructure with Terraform | p.207-208 | 7.1 "Terraform กับภาษา HCL" (portal/CLI alternatives (blog link dropped), HCL glossed, "Terraform code", HCL like JSON/YAML, providers; figure 7.3 redrawn as our figure) | taught |
| 7.7.1 Why Terraform? | p.208 | 7.1 "Terraform กับภาษา HCL" (providers for Azure/AWS/Google Cloud, transferable, custom providers, universal language, open-source claim + BUSL since 1.6 per web-check, in expander "เกร็ด: ใบอนุญาตของ Terraform") | taught |
| 7.7.2 Installing Terraform | p.208-209 | 7.1 "ลง Terraform แล้วดูหน้าตาโปรเจกต์" (binary on PATH (glossed), new download address, terraform --version, 1.5.6 vs 1.17.3, backward-compat claim marked unchecked) | taught |
| 7.7.3 Terraform project setup | p.209 | 7.1 "ลง Terraform แล้วดูหน้าตาโปรเจกต์" (example-3 file list from figure 7.4 as text, .tf files, naming is Davis's convention) | taught |
| 7.8 Creating an Azure resource group for your application | p.210 | 7.2 opening + "ตั้งต้นที่ example-1" (two files, apply runs every .tf in the folder; figure 7.5 told in prose) | taught |
| 7.8.1 Evolutionary architecture with Terraform | p.210-211 | 7.2 "โตทีละนิด" (term glossed, write/apply/check loop, examples run standalone; figure 7.6 redrawn as the chapter's own rg -> registry -> cluster evolution) | taught |
| 7.8.2 Scripting infrastructure creation | p.211 | 7.2 "resource group ในสามบรรทัด" (listing 7.1, type vs local name vs name, azurerm_ prefix, location) | taught |
| 7.8.3 Fixing provider version numbers | p.212 | 7.2 "ล็อกรุ่นของ provider" (listing 7.2, source, ~> meaning per docs, required_version, features {}, why pin, upgrade trick; current azurerm 5.15.0, subscription_id from 4.0 with snippet) | taught |
| 7.8.4 Initializing Terraform | p.212-213 | 7.2 "terraform init โหลด provider มาเก็บ" (cd, init, sample output, once per project/new provider, cache, forgetting is safe) | taught |
| 7.8.5 By-products of Terraform initialization | p.213 | 7.2 "terraform init โหลด provider มาเก็บ" (.terraform tree from figure 7.7 as text, windows_386 = platform in the book's figure, .terraform.lock.hcl + commit it + init -upgrade per docs) | taught |
| 7.8.6 Building your infrastructure | p.214-215 | 7.2 "terraform apply ให้ดูแผนก่อนลงมือ" (plan glossed, + create, known after apply, yes only, terraform plan, success output, check portal once) | taught |
| 7.8.7 Understanding Terraform state | p.215-218 | 7.3 "เปิดดู terraform.tfstate" + "ทำไมต้องจดเอง" (cat/type, trimmed sample, refresh, two reasons: ownership with สมมุติ shared subscription, drift glossed, performance, code leads and plan comes from the comparison; figure 7.8 redrawn as three inputs -> plan) | taught |
| 7.8.8 Destroying and recreating our infrastructure | p.218-219 | 7.3 "ลบทั้งหมด แล้วสร้างใหม่" (why now, cost, free-account note per web-check, destroy plan sample, no undo, 1m23s, destroy per example not per iteration, safer than manual delete, apply again, ch12 copies) | taught |
| 7.8.9 What have we achieved? | p.219 | 7.3 "ลบทั้งหมด แล้วสร้างใหม่" last paragraph (infra is code you can rebuild at will); recap not restated | brief |
| 7.9 Creating our container registry | p.220 | 7.4 opening + "registry ด้วยโค้ด" (redo ch3 registry with code) | brief |
| 7.9.1 Continuing the evolution of our infrastructure | p.220 | 7.4 "registry ด้วยโค้ด" (example-2, init, destroy example-1 first) | brief |
| 7.9.2 Creating the container registry | p.220-221 | 7.4 "registry ด้วยโค้ด" (listing 7.3, unique name + letters/digits only, admin_enabled + current default false and Microsoft advice, sku Basic, reference -> resource graph (glossed) -> order, -auto-approve glossed, pipeline glossed, docs warning) | taught |
| 7.9.3 Terraform outputs | p.221-222 | 7.4 "output แสดงค่าหลังสร้าง" (Outputs sample, listing 7.4, login_server/admin_username/admin_password) | taught |
| 7.9.4 Outputting sensitive values from Terraform | p.222-223 | 7.4 "ค่าลับไปโผล่ที่ไหนบ้าง" (<sensitive>, book's "refuses without it" claim marked untested, pipeline logs reason with สมมุติ, output -raw, plain text in tfstate, where-it-shows table, docs agree, delete state in pipelines) | taught |
| 7.9.5 Just don't output sensitive values | p.223 | 7.4 "ค่าลับไปโผล่ที่ไหนบ้าง" last paragraph (don't output secrets in production; example-3 drops all outputs) | taught |
| 7.9.6 Getting the details of your container registry | p.223 | 7.4 "ถามอาชัวร์เอาเมื่อต้องใช้" (az acr show / credential show, general form, table vs JSON, portal; az acr login mentioned in the registry h2) | taught |
| 7.9.7 What have we achieved? | p.223-224 | 7.4 (recap not restated; each point is taught in the h2s above) | brief |
| 7.10 Refactoring to share configuration data | p.224 | 7.4 "ตัวแปรกันค่าซ้ำ" (repeated values, สมมุติ region move) | taught |
| 7.10.1 Continuing the evolution of our infrastructure | p.224 | 7.4 "ตัวแปรกันค่าซ้ำ" (example-3, destroy earlier first) | brief |
| 7.10.2 Introducing Terraform variables | p.224-225 | 7.4 "ตัวแปรกันค่าซ้ำ" (listing 7.5, default vs prompt, var., listings 7.6/7.7, change once) | taught |
| 7.11 Creating our Kubernetes cluster | p.225 | 7.5 opening + "คลัสเตอร์ในไฟล์เดียว" | brief |
| 7.11.1 Scripting creation of your cluster | p.225-226 | 7.5 "คลัสเตอร์ในไฟล์เดียว" (listing 7.8, fields mapped to the 6.4 portal steps, dns_prefix, node pool 1 x Standard_B2s, ch12 more nodes, identity: service principal (ed. 1) vs SystemAssigned managed identity, both glossed; open question B2s per web-check; node_provisioning_profile dropped from the text, kept in gpu-rows) | taught |
| 7.11.2 Attaching the registry to the cluster | p.226 | 7.5 "ให้คลัสเตอร์ดึงอิมเมจจาก registry ได้" (listing 7.9, role assignment + kubelet glossed, AcrPull, scope; our figure; skip_service_principal_aad_check warning per web-check; AAD -> Entra ID) | taught |
| 7.11.3 Building our cluster | p.226-227 | 7.5 "apply แล้วไปชงกาแฟ" (apply -auto-approve still prompts for variables, prompt sample, unique app_name, prod/test copies (ch12) vs letters-only rule, book's 1.24.6 vs 1.27.3 inconsistency, wait) | taught |
| 7.11.4 What have we achieved? | p.227 | 7.5 "apply แล้วไปชงกาแฟ" last sentence ("ได้คลัสเตอร์จากโค้ด"; the "simpler than you thought" remark cut by the fixer) | brief |
| 7.12 Deploying to our cluster | p.228-229 | 7.5 "ลองส่งเซอร์วิสขึ้นคลัสเตอร์ใหม่" (example-4 = ch6 example-2, get-credentials, build with the missing "." added, tag/login/push, deploy.yaml image edit, apply/get, EXTERNAL-IP + /video, delete) | taught |
| 7.13 Destroying our infrastructure | p.229 | 7.5 "ลบทั้งหมดเมื่อเลิกใช้" (destroy, credits then real money, rebuild at will, people depending -> ch12) | taught |
| 7.14 Terraform review | p.229-230 | 7.5 "ทบทวนคำสั่ง" (table 7.2 + four more commands met in the chapter) | taught |
| 7.15 Continue your learning | p.230 | 7.5 expander "เกร็ด: อ่านต่อที่ไหน" (three Manning books, Terraform docs exercise) | expander |
| Summary | p.230-231 | 7.5 "ทบทวนคำสั่ง"; every summary bullet is taught in 7.1-7.5 above, not restated | brief |

## Key points per section (plain words, as a reader would say them after reading)

### Intro, 7.1-7.7.3 (p.203-209) -> 7.1
- Infrastructure as code: the registry and cluster we clicked in ch3/ch6 are now made by running code on our machine; results appear in Azure. -> 7.1 h2 1 + figure
- The code is documentation that cannot go stale, because it is what builds the infra; declarative lets the tool work out the changes. -> 7.1 h2 1
- Pick a Kubernetes version AKS still offers (get-versions); the book's 1.27.3 is gone. -> 7.1 h2 2
- Terraform runs HCL; providers are plugins per cloud (Azure, AWS, Google Cloud); skill transfers. -> 7.1 h2 3 + figure
- Install = binary on PATH; terraform --version; a project is a folder of .tf files, named by Davis's convention. -> 7.1 h2 4

### 7.8-7.8.6 (p.210-215) -> 7.2
- apply runs every .tf in the current folder; build infra little by little (evolutionary architecture). -> 7.2 h2 1-2 + figure
- resource "type" "local name" { name, location }: three lines make a resource group. -> 7.2 h2 3
- Pin provider versions (~> 3.71.0 = patch updates only); today's provider is 5.x and wants subscription_id. -> 7.2 h2 4
- init downloads providers into .terraform, once per project and per new provider. -> 7.2 h2 5
- apply shows a plan (+ create) and waits for yes; read it first. -> 7.2 h2 6

### 7.8.7-7.8.9 (p.215-219) -> 7.3
- terraform.tfstate records what this project created (JSON with ids). -> 7.3 h2 1
- Terraform owns only what is in its code or state, refreshes those from the cloud (drift, speed), and compares state with code to compute the plan. -> 7.3 h2 2 + figure
- destroy shows a minus plan, cannot be undone, removes only this project's things; destroy after each example, apply rebuilds. -> 7.3 h2 3

### 7.9-7.10 (p.220-225) -> 7.4
- A registry in code; referencing the resource group's name links the two so Terraform orders them. Names unique, letters/digits only. -> 7.4 h2 1
- -auto-approve skips the yes prompt, needed for pipelines. -> 7.4 h2 1
- Outputs print values after apply; sensitive hides them in the terminal only; output -raw and tfstate show the password; so do not output secrets. -> 7.4 h2 2-3 + table
- Get registry details from az acr show / credential show when needed. -> 7.4 h2 4
- variables.tf holds shared values; no default = Terraform asks. -> 7.4 h2 5

### 7.11-7.15, Summary (p.225-231) -> 7.5
- The cluster resource maps the 6.4 portal choices to code; SystemAssigned identity replaces the service principal. -> 7.5 h2 1
- A role assignment (AcrPull on the registry for the kubelet identity) replaces --attach-acr; the skip flag is risky today. -> 7.5 h2 2 + figure
- apply prompts for variables even with -auto-approve; app_name must be a unique, valid registry name; version from 7.1. -> 7.5 h2 3
- Test with one service exactly as in ch6, then destroy everything to stop paying. -> 7.5 h2 4-5
- Review: init, apply -auto-approve, destroy (+ plan, output -raw, --version). -> 7.5 h2 6

## Up-to-date notes stated in the episodes (ch07-web-check.md, "What a writer must say")
1 Terraform 1.17.3, BUSL since 1.6 -> 7.1 · 2 Kubernetes versions 1.35-1.37, omit option -> 7.1, 7.5 · 3 azurerm 5.x + subscription_id -> 7.2 · 4 docker build missing "." -> 7.5 · 5 skip_service_principal_aad_check risk -> 7.5 · 6 registry names letters/digits vs flixtube-prod -> 7.4, 7.5 · 7 admin_enabled default false, az acr login -> 7.4 · 8 sensitive only hides in the terminal -> 7.4 · 9 free account: $200 credit for 30 days + 12-month free services (re-checked by fixer on azure.microsoft.com) -> 7.3, 7.5 · 10 not confirmed (outputs, B2s, node_provisioning_profile, provider 5.x apply) -> tone lines of 7.1-7.5, 7.5 h2 1.

## Run status
Nothing in this chapter was run (owner's decision 2026-12-03). Episodes 7.1-7.5 carry the tone line and a RUN-PENDING comment; what to run later is in SCRATCH/bm7/gpu-rows.md (12 rows).
