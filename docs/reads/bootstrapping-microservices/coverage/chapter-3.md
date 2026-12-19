# Coverage map: chapter 3 "Publishing your first microservice" (p.57-88)

Episodes: 3.1 = `chapter-3-1.astro` (chapter intro, 3.1, 3.3-3.7, 10 min), 3.2 = `chapter-3-2.astro` (3.2, 3.8-3.8.2, 8 min), 3.3 = `chapter-3-3.astro` (3.8.3-3.8.5, 7 min), 3.4 = `chapter-3-4.astro` (3.9-3.11, Summary, 9 min).
Book page = PDF page - 28. Titles and page ranges only; key points are our own one-line paraphrases.
Run notes: `.reads-src/bootstrapping-microservices/ch03-run-3-1.md`, `ch03-run-3-2.md` (covers 3.2 and 3.3), `ch03-run-3-4.md`.
Revised 2026-12-02 after the review panel: 3.2 split into 3.2 (Dockerfile + build) and 3.3 (run); old 3.3 is now 3.4.

## Sections

| Section | Pages | Where it is taught (episode + h2) | Status |
|---|---|---|---|
| Chapter intro | p.57-58 | 3.1 opening + "ห่อ แล้วส่งไปเก็บ" (package/publish, Docker the only new tool); private registry and Azure in 3.1 "ทำไมต้อง Docker" and 3.4 | taught |
| 3.1 New tool: Docker | p.58 | 3.1 "ห่อ แล้วส่งไปเก็บ" + "ลงแล้วเช็ก" (OS list, WSL2) | brief |
| 3.2 Getting the code | p.58 | 3.2 "เอาโค้ดของบทมาก่อน" (git clone, cd, example-1 = ch2 example-2) | taught |
| 3.3 What is a container? | p.58-59 | 3.1 "คอนเทนเนอร์คืออะไร" + h3 VM (figure 3.1 redrawn, OS/kernel/WSL2 grounded) | taught |
| 3.4 What is an image? | p.59-60 | 3.1 "อิมเมจคืออะไร" + h3 "อิมเมจแก้ไม่ได้ ซึ่งเป็นข้อดี" (figure 3.2 redrawn, note.txt run) | taught |
| 3.5 Why Docker? | p.60-61 | 3.1 "ทำไมต้อง Docker" | taught |
| 3.6 Why do we need Docker? | p.61 | 3.1 "ทำไมต้อง Docker" (registry term, three jobs, figure 3.3 redrawn) | taught |
| sidebar: Standardize your environment | p.61 | 3.1 expander "ปัญหา เครื่องผมรันได้" | expander |
| 3.7 Adding Docker to our development environment | p.62-63 | 3.1 "เพิ่ม Docker ลงโต๊ะทำงาน" (figure 3.4 in prose) | taught |
| 3.7.1 Installing Docker | p.63 | 3.1 "ลงแล้วเช็ก" (Docker Desktop, WSL2 first, wsl -l -v) | brief |
| 3.7.2 Checking your Docker installation | p.63-64 | 3.1 "ลงแล้วเช็ก" (docker --version run, engine/daemon, engine-down error) | taught |
| sidebar: Windows users: Linux terminal or Windows Terminal? | p.63 | 3.1 expander "บน Windows ใช้เทอร์มินัลตัวไหนดี" | expander |
| 3.8 Packaging our microservice | p.64 | 3.2 opening (three steps, 1-2 here, 3 in 3.3) | brief |
| 3.8.1 Creating a Dockerfile | p.64-66 | 3.2 "สูตรของอิมเมจ: Dockerfile" + h3 FROM / package before code (layer cache) / RUN vs CMD / video (table, figure 3.6) | taught |
| 3.8.2 Packaging and checking our Docker image | p.66-69 | 3.2 "ห่อเป็นอิมเมจ" + h3 "ชื่อเต็มของอิมเมจ" (anatomy figure) + "เช็กว่าได้อิมเมจแล้ว" (image list, docker history run) | taught |
| sidebar: The .dockerignore file | p.66 | 3.2 expander "ไฟล์ .dockerignore" (COPY . . run) | expander |
| 3.8.3 Booting our microservice in a container | p.69-72 | 3.3 "บูตเป็นคอนเทนเนอร์" + h3 "ทำไมต้องมีทั้ง -p และ -e" (idea first, port figure, forgot -e, port clash) | taught |
| 3.8.3 sub: Checking the container | p.71 | 3.3 h3 "เช็กคอนเทนเนอร์ แล้วเช็กเซอร์วิส" (container list sample, placeholder rule) | taught |
| 3.8.3 sub: Checking our microservice | p.71-72 | 3.3 same h3 (docker logs, browser) | taught |
| 3.8.4 Debugging the container | p.72-73 | 3.3 "เข้าไปดูข้างใน" (exec -it bash, exit, sh vs bash) + expander ps/PID | taught |
| sidebar: Exploring other containers | p.72 | 3.3 expander "อิมเมจของคนอื่นก็รันได้ทันที" (27107 typo, run) | expander |
| 3.8.5 Stopping the container | p.73 | 3.3 "หยุดและลบ" (stop, --all, rm, exec-after-stop correction) + expander 11-second stop | taught |
| 3.9 Publishing our microservice | p.73 | 3.4 "สี่ขั้นของการส่งขึ้น" (+ local registry:2 option up front) | taught |
| 3.9.1 Creating a private container registry | p.74-78 | 3.4 "สร้าง registry ส่วนตัวบน Azure" (portal steps, SKU, resource group, admin user for learning only) | taught |
| 3.9.2 Pushing our microservice to the registry | p.79-82 | 3.4 "login, tag แล้ว push" | taught |
| sidebar: Public vs. private | p.79 | 3.4 expander "ถ้าอยากแจกอิมเมจให้ทุกคน" | expander |
| 3.9.2 sub: Authenticating with the registry | p.79-80 | 3.4 h3 "login ก่อน" (--password-stdin first, book form + warning, shell history) | taught |
| 3.9.2 sub: Tagging our image | p.80-81 | 3.4 h3 "ติดชื่อที่บอกปลายทาง" (callback to 3.2 anatomy, same ID) | taught |
| 3.9.2 sub: Pushing our image to the registry | p.81 | 3.4 h3 "ส่งขึ้น" (push without tag denied) | taught |
| 3.9.2 sub: Checking that our image made it to the registry | p.81 | 3.4 h3 "ส่งขึ้น" (Repositories page, manifest = list of layers) | brief |
| 3.9.2 sub: Uploading new versions | p.82 | 3.4 h3 "รุ่นใหม่ ป้ายใหม่" | taught |
| 3.9.3 Booting our microservice from the registry | p.83 | 3.4 "ลบของในเครื่อง แล้วดึงจาก registry" | taught |
| 3.9.3 sub: Cleaning up our mess | p.83-84 | 3.4 h3 "ลบคอนเทนเนอร์ก่อน แล้วค่อยลบอิมเมจ" (idea first, sample outputs with the IDs to copy, rmi errors run) | taught |
| 3.9.3 sub: Running a container directly from the registry | p.85 | 3.4 h3 "บูตจาก registry" (pull run, logout then pull) | taught |
| sidebar: Cleaning up everything all at once | p.85 | 3.4 expander "ล้างทุกอย่างของ Docker ในเครื่อง" (warning first, volumes, shell syntax attributed) | expander |
| 3.9.4 Deleting your container registry | p.85-86 | 3.4 "สร้าง registry ส่วนตัวบน Azure" last paragraph | brief |
| 3.10 Docker review | p.86-87 | 3.4 "ทั้งบทในภาพเดียว" (figure 3.19 redrawn, command table) | taught |
| 3.11 Continue your learning | p.88 | 3.4 "ทั้งบทในภาพเดียว" last paragraph | brief |
| Summary | p.88 | 3.4 "ทั้งบทในภาพเดียว" (restates; nothing new) | brief |

Counts: taught 26 · brief 7 · expander 6 · skipped 0 (39 rows).

## Key points per section (plain words, as a reader would say them after reading)

### Chapter intro (p.57-58)
- Before deploying many services to a cluster, we must be able to package and publish one.
- Publishing = bundle code, assets and dependencies into one package, then put it somewhere the cluster can reach (a container registry).
- The registry is private because FlixTube stands in for a private company's app.
- The book makes the registry by hand on Azure now, and with code in chapter 7.
- The chapter ends by running the published service straight from the registry on our own computer.

### 3.1 New tool: Docker (p.58)
- Docker 24.0.5 is the tool for packaging, publishing and testing services.
- Some groundwork is worth it because Docker is used everywhere from now on and helps when things break.
- Works on Linux, macOS, Windows 10+; Windows needs WSL2 first.

### 3.2 Getting the code (p.58)
- One example project (example-1), the video streaming service from chapter 2's example-2; clone the chapter-3 repo.

### 3.3 What is a container? (p.58-59)
- A container holds a service; formally it virtualizes a server (OS and hardware).
- Containers split one computer's resources among many services; that is part of what makes microservices affordable.
- VMs also isolate services and came first; a VM carries a full OS copy on virtual hardware, so it is heavier; containers share the host OS and are lighter.
- Later many containers run on Kubernetes; this chapter runs one.

### 3.4 What is an image? (p.59-60)
- An image is a bootable snapshot of the service: code, dependencies, assets.
- Images are immutable; a container's filesystem can change (used in chapter 5).
- Immutability means tests and security checks done on an image stay valid.
- An image is the dormant service; a container is it running (figure 3.2).

### 3.5 Why Docker? (p.60-61)
- Docker is nearly everywhere and well supported; alternatives exist; even used for IoT.
- The author calls it a universal package manager: packages and publishes, works for any tech stack.
- Docker's CLI is open source.

### 3.6 Why do we need Docker? (p.61)
- Three jobs: package into an image, publish to a private registry, run in a container; running in production is the point, the first two make it possible.
- This chapter does all three on the dev computer; Kubernetes deploy waits for chapter 6 (figure 3.3).
- Sidebar: Docker standardizes environments so dev matches production and problems show up before customers.

### 3.7 Adding Docker to our dev environment (p.62-63)
- The dev environment gains Docker (figure 3.4); we can still run a service straight on Node.js.
- Testing the image locally before and after publishing is useful, and later helps debug a misbehaving service (chapter 11).
- Install Docker Desktop from docs.docker.com; Windows needs WSL2 first.
- Check with docker --version (24.0.5 in the book; newer is likely compatible).
- Sidebar: Windows Terminal is fine for most commands; some later shell scripts (chapter 8) need the WSL2 Linux terminal.

### 3.8 Packaging our microservice (p.64-73)
- Steps: write a Dockerfile, build the image, boot it as a container to test.
- Dockerfile = the recipe (script) for building an image; lines copy files and install dependencies (figure 3.5, 3.6).
- Baking the sample video into the image is a temporary shortcut until chapter 4.
- Listing 3.1 line by line: FROM base image node:18.17.1; WORKDIR; COPY package*.json; RUN npm ci --omit=dev; COPY src; COPY videos; CMD npm start.
- Base images let us reuse others' images from Docker Hub or our own; pick one for your stack.
- RUN executes during the build; CMD runs when the container starts.
- .dockerignore keeps .git, .github, node_modules out of the build so builds stay fast.
- docker build -t video-streaming --file Dockerfile . ; the trailing dot is the build context (current directory); -t names the image; --file is optional (used in chapter 5).
- First build downloads the base image; later builds use the cache.
- The image gets a unique ID; without a version the tag is latest (chapter 8 sets versions).
- docker image list shows REPOSITORY, TAG, IMAGE ID, CREATED, SIZE.
- docker run -d -p 3000:3000 -e PORT=3000 video-streaming: -d detached, -p host:container port forwarding, -e env var, last arg the image name; prints the container ID.
- Port already in use is the common error; free it or pick another port.
- docker container list shows running containers with a short ID.
- docker logs <id> shows the service output; then the video plays at localhost:3000/video.
- docker exec -it <id> bash opens a shell inside to look around with cd, ls, ps.
- Sidebar: any public image runs with docker run, e.g. mongo, no account needed.
- docker stop keeps the container; docker container list --all shows stopped ones; docker rm deletes.

### 3.9 Publishing our microservice (p.73-86)
- Steps: create a private registry (once), docker login, docker push, docker run from the registry.
- All major clouds offer registries; the book uses Azure (free first-month credit, easy to delete resources); private because the app is proprietary.
- Azure portal steps: create resource, Container Registry, globally unique name gives the URL (bmdk1.azurecr.io), Basic SKU, resource group, enable Admin user, note username and password.
- Sidebar: public images can go to Docker Hub (account needed; more than one private image needs a paid plan).
- docker login with URL, username, password; warning about --password on the command line (fixed in chapter 8).
- docker tag adds the registry URL to the image name; it is a new name for the same image (same ID).
- docker push <registry>/<name>:<version> uploads; the two-step tag-then-push is awkward but required.
- Check the registry's Repositories page; versions listed.
- Real versions instead of latest: change code, build, tag 1, push; again for 2; chapter 8 automates it.
- To test the published image, remove local containers and images first, otherwise docker run uses the local copy.
- Containers stay until removed; images cannot be removed while containers use them; docker rmi --force removes an image with several tags.
- docker run with the full registry name pulls the image, then runs it; same flags as before.
- Sidebar: nuke everything with docker stop/rm $(docker ps -a -q) and docker system prune --volumes --all (Unix shells only; next builds re-download base images).
- Delete the Azure registry or keep it for chapter 6.

### 3.10 Docker review (p.86-87)
- Pipeline: Dockerfile, build, push, run (figure 3.19); command table 3.3.

### 3.11 Continue your learning + Summary (p.88)
- Further Docker books and docs; next chapter runs several services at once.

## Where each key point lands (2026-12-02)

All key points above are placed; none is missing. By section:
- Chapter intro, 3.1, 3.2: 3.1 opening and "ห่อ แล้วส่งไปเก็บ" (every bullet); Windows/WSL2 in "ลงแล้วเช็ก".
- 3.3: 3.1 "คอนเทนเนอร์คืออะไร" (holds a service, virtualize, resource sharing, cost) and h3 VM (VM first, full OS, lighter containers, figure); Kubernetes many vs one container: last paragraph of the section.
- 3.4: 3.1 "อิมเมจคืออะไร" (snapshot, dormant service, figure 3.2) and h3 immutable (container writable, ch5, tests stay valid).
- 3.5-3.6: 3.1 "ทำไมต้อง Docker" (ubiquity, alternatives, IoT, universal package manager, any stack, open-source CLI, three jobs, ch6) + expander for the standardize sidebar.
- 3.7: 3.1 "เพิ่ม Docker ลงโต๊ะทำงาน" (figure 3.4 in prose, still run on Node, local tests, ch11), "ลงแล้วเช็ก" (Docker Desktop, WSL2, docker --version, newer versions ok) + Windows Terminal expander.
- 3.8: 3.2 (Dockerfile through image list, .dockerignore) and 3.3 (run, port clash, container list, logs, browser, exec, mongo sidebar, stop/--all/rm): three steps (opening), Dockerfile as recipe + layout (prose, figure 3.6), video baked in (h3), listing line by line (table), base image + Docker Hub (h3 FROM), RUN vs CMD (h3), .dockerignore (expander), build flags + dot + general format, cache, ID, latest/ch8, image list columns, run flags, port clash, container list, logs, browser, exec, mongo sidebar, stop/--all/rm.
- 3.9: 3.4 every bullet: four steps, clouds + Azure reasons + cost warning, portal steps + unique name + Basic SKU + resource group + Admin user, Docker Hub sidebar, login + warning/ch8, tag same ID, push awkwardness, Repositories check, versions 1/2/ch8, delete local first, container/image order + rmi --force, pull then run, prune sidebar, delete registry.
- 3.10-3.11, Summary: 3.4 "ทั้งบทในภาพเดียว" (pipeline figure, command table, further reading in one line, next chapter).

Small items left out on purpose: the "photographic memory" aside (p.70) and the author's AWS jab kept as one parenthesis; the Docker CLI and community URLs (named, not linked); the three book titles in 3.11 (one line says three more Manning books exist).

## Book issues flagged in the episodes
- p.72 sidebar maps `-p 27017:27107` (container side should be 27017): 3.3 expander. Run-verified: book mapping cannot connect, 27017:27017 pings.
- p.71 general format `-d p` (missing dash) and p.70 figure's en-dash `–e`: 3.3 one-line note at the end of "หยุดและลบ".
- p.73 says you can still shell into a stopped container; Docker's docs say `docker exec` needs a running container: 3.3 "หยุดและลบ". Run-verified: `container ... is not running`.
- Table 3.3 uses `sh`, text uses `bash` (p.72 vs p.87): 3.3 "เข้าไปดูข้างใน".

## Run status
Docker Desktop was down for the first ~40 minutes (10-minute wait, 20 checks), then the owner started it and every run went through (`ch03-run-3-1.md`, `ch03-run-3-2.md`, `ch03-run-3-3.md`). The book's Azure registry was replaced by a local `registry:2` on localhost:5000 with a test htpasswd user, and the episode says so. Book outputs that are not ours stay labelled "ผลในเล่ม". New findings from the runs used in the episodes: image size breakdown (base 1.09GB), `docker stop` takes 11.3 s with exit 137 (shell-form CMD), `.dockerignore` with a fresh cache: the book's Dockerfile sends 1.12MB with or without it (node_modules is not sent either way); with `COPY . .` 1.12MB vs 3.92MB and 81 host node_modules entries land in the image. The first-round 209 B was an incremental transfer from the previous build's cache and is no longer quoted, Docker 29's new `docker image list` columns.
