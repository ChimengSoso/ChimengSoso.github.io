# Coverage map · Akka in Action, 2nd ed. · Chapter 13 "Clustering, part 2"

Book pages p.264-283 (PDF pages 288-307; book page = PDF page - 24). Titles and page ranges only, no book text.
Episodes: `chapter-13-1` (opener, 13.1-13.1.2: Bootstrap on one machine), `chapter-13-2` (13.2-13.2.5: Kubernetes, book only, RUN-PENDING), `chapter-13-3` (13.3-13.3.2: Split Brain Resolver), `chapter-13-4` (13.4 + Summary: cluster singleton).
Code: Akka 2.6.20 + akka-management 1.1.4 (Scala 2.13.16) and Pekko 1.7.1 + pekko-management 1.2.1 (Scala 2.13.18), Java 22, Windows 11, 2026-12-03; several JVMs on one machine, ports 33xxx. Not run here: all of 13.2 (no Kubernetes; rows for the GPU computer in akka13 gpu-rows.md), lease-majority, a real two-sided network partition, the p.280 wallet duplication. Run notes: `.reads-src/akka-in-action/ch13-run.md` (gitignored).
Status: filled 2026-12-03 by the writer; updated the same day by the panel fixer. 37 rows: 32 taught (12 of them "not run", 13.2), 5 brief, 0 expander-only, 0 skipped. Reading minutes (body Thai chars incl. quiz / 1050, rounded): 6, 8, 9, 5.

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Chapter opener + "This chapter covers" (Bootstrap in Kubernetes, SBR, singleton; fixed seed IPs are not for production) | p.264 | 13-1 · opening paragraphs (Bootstrap and Kubernetes glossed) | taught |
| NOTE: source code chapter13a | p.264 | 13-1 · expander (sbt runMain vs our java start) | brief (repository pointer) |
| 13.1 Akka Cluster Bootstrap: dependencies; why list modules explicitly (transitive versions, warning or exception) | p.265 | 13-1 · h2 "dependency ที่ต้องใส่ และบรรทัดที่ขาดไป" (run: book list + akka-management-cluster-http fails on 2.6.20 because cluster-http 1.1.4 pulls sharding 2.6.14; the book's two lines alone pull no sharding, checked by sbt resolution; fix with akka-cluster-sharding) | taught |
| 13.1.1 Clustering in local: three settings (provider, discovery, management) | p.265 | 13-1 · h2 "ค่าตั้ง: บอกว่าโหนดอยู่ไหน" | taught |
| required-contact-point-nr = 2 default; set it to the initial cluster size | p.265 | 13-1 · same h2 | taught |
| Listing 13.1 config with fixed IPs (config.services endpoints, service-name, discovery-method config) | p.265-266 | 13-1 · same h2 (ports changed, management port vs cluster port) | taught |
| Listing 13.2 App (hostname per node, Behaviors.empty, AkkaManagement + ClusterBootstrap start); business logic independent of cluster formation; demo only | p.266-267 | 13-1 · h2 "แอปที่ไม่ทำอะไรนอกจากตั้งคลัสเตอร์" | taught |
| 13.1.2 Cluster in action: node 1 output (no seed nodes, management binds, discovery config, LowestAddressJoinDecider, 0 seed nodes, confirmed 1 < required 2 loop) | p.267-268 | 13-1 · h2 "โหนดแรกรอ จนกว่าจะเห็นครบสอง" (run, plus the extra WARN/ERROR probing lines) | taught |
| seed-nodes takes precedence over Bootstrap; never mix | p.267 | 13-1 · same h2 + quiz | taught |
| Node 2 starts; node 1 joins itself, leader, Up, returns itself as seed; InitJoin/InitJoinAck; node 2 Joining then Up | p.268 | 13-1 · h2 "โหนดที่สองมา ที่อยู่ต่ำสุดตั้งคลัสเตอร์" + own sequence SVG (run, 9 s to Welcome, /cluster/members) | taught |
| Node 2 knows it is not lowest, only waits and joins; Welcome from node 1 | p.268 | 13-1 · same h2 | taught |
| 13.2 Clustering with the Kubernetes API intro: sbt-native-packager plugin; akka-discovery-kubernetes-api + akka-management-cluster-http | p.269 | 13-2 · h2 "สิ่งที่ต้องเพิ่ม" (cluster-http is the module that pulled sharding 2.6.14 in 13-1; same fix expected, to confirm on Kubernetes) | taught (not run) |
| NOTE: source code chapter13b | p.269 | 13-2 · h2 "แพ็กแอปเป็น Docker image" (build from chapter13b folder) | brief (repository pointer) |
| 13.2.1 Creating the Docker image: version, enablePlugins, exposed ports, base image; archetype vs format plugin | p.269 | 13-2 · same h2 (archetype, image glossed; exposed 2552 vs Artery 25520 stated as a book inconsistency) | taught (not run) |
| JavaAppPackaging vs JavaServerAppPackaging (daemon user) | p.270 | 13-2 · same h2 | brief |
| Config: discovery-method kubernetes-api, management port 8558, bind-hostname 0.0.0.0; NOTE on 0.0.0.0 | p.270 | 13-2 · same h2 | taught (not run) |
| docker:publishLocal output; tag, docker login, push to Docker Hub | p.270-271 | 13-2 · same h2 + own pipeline SVG (adoptopenjdk retired note is ours) | taught (not run) |
| What you need: Deployment, Role + RoleBinding, ServiceAccount, Kubernetes server | p.271 | 13-2 · h2 "Deployment: image จำนวน pod และป้ายที่ใช้หากัน" | taught |
| 13.2.2 Kubernetes deployment: image, replicas, imagePullPolicy, pod names | p.271 | 13-2 · same h2 (full Listing 13.5 shown first, then walked part by part; pod, Deployment glossed; IfNotPresent vs Always stated) | taught (not run) |
| Listing 13.3 labels and AKKA_CLUSTER_BOOTSTRAP_SERVICE_NAME from metadata.labels['app'] | p.271-272 | 13-2 · same h2 + own label-flow SVG | taught (not run) |
| Sidebar "Filtering by label" (kubectl get pod -l; matchLabels is a Kubernetes requirement) | p.272 | 13-2 · same h2 (kubectl glossed; three app label values stated as a book inconsistency) | taught |
| Three options for the service name in precedence order; pod-label-selector "app=%s"; why the env var keeps code independent of deployment; NOTE | p.272-273 | 13-2 · same h2 (code block + ordered list) | taught |
| Listing 13.4 readiness and liveness probes (/alive, /ready, port named management 8558) | p.273-274 | 13-2 · h2 "probe: ยังอยู่ไหม พร้อมรับงานหรือยัง" (restart vs no traffic is ours; /health vs /alive and "same endpoint" stated as book inconsistencies) | taught (not run) |
| 13.2.3 Optional: Java options (JAVA_OPTS -Xmx1024m) | p.274 | 13-2 · h3 "JAVA_OPTS และ strategy" (heap glossed) | brief |
| Listing 13.5 full deployment.yml (rolling update strategy, serviceAccountName) | p.274-275 | 13-2 · h2 "Deployment" (file shown first) + h3 "JAVA_OPTS และ strategy" (strategy explanation is ours) | taught (not run) |
| 13.2.4 Role and RoleBinding: user account vs default SA; Listing 13.6 | p.275-276 | 13-2 · h2 "สิทธิ์อ่านรายชื่อ pod" (ServiceAccount, Role/RoleBinding glossed) | taught (not run) |
| 13.2.5 Service account: separate SA my-cluster, serviceAccountName | p.276 | 13-2 · same h2 (RoleBinding still names default: flagged as our guess, book silent) | taught (not run) |
| minikube start, namespace, SA, roles, deployment, get po (47 s, READY 1/1), pod logs with three nodes Up | p.276-277 | 13-2 · h2 "deploy บน minikube" (book output, marked not run) | taught (not run) |
| 13.3 Split Brain Resolver intro: config line; unreachable is relative; gossip; sharding problem | p.277 | 13-3 · h2 "โหนดที่ตายยังเป็น Up แต่มีป้าย unreachable" (gossip + failure detector, link 8-2) + h2 "เปิด SBR ด้วยค่าตั้งสามบรรทัด" (book line in expander; run: typo ignored, class name crashes) | taught |
| 13.3.1 An unreachable problem: duplicated entities; Figure 13.1 states (no unreachable state); unreachable event and tag; Figure 13.2 split | p.277-278 | 13-3 · h2 "โหนดที่ตายยังเป็น Up แต่มีป้าย unreachable" + own SVG (fig 13.2 redrawn; fig 13.1 = fig 8.7 redrawn in 8-2, linked, status list restated) | taught |
| Listing 13.7 view from node 1; Listing 13.8 view from node 3 | p.279-280 | 13-3 · same h2 + h3 "ฝั่งโหนด 3 เห็นภาพกลับด้าน" (run: both views, crash instead of partition) | taught |
| Duplicated sharded entities, wallet A $100 + $100, persisted entities worse; need a strategy; not a panacea | p.280 | 13-3 · h2 "ทำไมปล่อยไว้ไม่ได้" (numbers walked; our note: duplication needs each side to remove the other first) | taught (wallet not run) |
| stable-after 20 s; down-all-when-unstable 15 s; all nodes down when no decision | p.280 | 13-3 · h2 "SBR รอให้ภาพนิ่งก่อนตัดสิน" + h3 "ฝั่งที่น้อยกว่าปิดตัวเอง" (run: 20 s wait, DownUnreachable, DownReachable including myself; the book's wording on when the wait happens is contradicted by the run, stated; down-all-when-unstable not run) | taught |
| 13.3.2 SBR strategies: keep-majority, lease-majority, static-quorum, keep-oldest with recommended / options / corner cases | p.280-281 | 13-3 · h2 "สี่กติกาให้เลือก" table (4 columns, run results in prose) + h3 tie (run: keep-oldest, static-quorum, 1 vs 1 tie contradicts book; lease not run) | taught |
| 13.4 Cluster singletons: one instance, oldest node, moved on removal; uses; anti-pattern (SPOF, bottleneck); downtime; oldest overloaded | p.281-282 | 13-4 · h2 "แอคเตอร์ตัวเดียวทั้งคลัสเตอร์" | taught |
| Code: MyBehavior, ClusterSingleton factory, SingletonActor with supervise restart, init; one instance however often init runs; not persistent | p.282 | 13-4 · h2 "สร้าง singleton" + h2 "init บนทุกโหนด ได้ตัวเดียว" + h2 "ฆ่าโหนดที่ singleton อยู่" (run: one instance, 18 s gap explained incl. down-removal-margin, counter restarts; Pekko moves by join order) | taught |
| Summary | p.282-283 | 13-4 · expander "บทสรุปของเล่ม (p.282-283)" | brief |

## Key points per section (our words) and where they land

**Opener, 13.1** (13-1)
- Fixed seed IPs do not fit machines whose IPs change; Bootstrap lets nodes find each other → opening.
- List every Akka module at one version; the book's list itself fails on 2.6.20 and needs akka-cluster-sharding → h2 dependency (run).
- With Bootstrap you list where the management endpoints are, not who the seeds are; seed-nodes wins if present → h2 ค่าตั้ง + h2 โหนดแรกรอ.
- Nobody forms a cluster until the required number of contact points (2) answer → h2 โหนดแรกรอ (run).
- The lowest address forms the cluster; the others get it as seed over HTTP and join → h2 โหนดที่สองมา + SVG (run).

**13.2** (13-2, not run)
- Kubernetes gives pods unknown IPs; Bootstrap asks the API for pods with label app=X → opening + h2 Deployment + SVG.
- sbt-native-packager builds the image (archetype = what, format = how); push it to a registry → h2 Docker image + SVG.
- The search name comes from service-name, else AKKA_CLUSTER_BOOTSTRAP_SERVICE_NAME, else the ActorSystem name; the env var from the pod label keeps code independent → h2 Deployment.
- Probes ask Akka Management whether the pod is alive and ready → h2 probe.
- A Role bound to the ServiceAccount the Deployment uses lets the app read pods → h2 สิทธิ์.

**13.3** (13-3)
- Unreachable is a relative tag; members stay Up → h2 unreachable (run, both views).
- Both sides running means duplicated entities and diverging journals; one side must go → h2 ทำไมปล่อยไว้ไม่ได้.
- SBR waits stable-after (20 s) then decides; each side decides from its own view → h2 SBR รอ + h3 ฝั่งที่น้อยกว่า (run).
- Four strategies with their corner cases → h2 สี่กติกา (run: keep-oldest, static-quorum).
- In a 1 vs 1 tie the lowest-address side survives, not "all terminated" → h3 tie (run on both).
- A downed node that comes back shuts itself down (quarantined) → h2 โหนดที่ถูก Down แล้วกลับมา (run, freeze).

**13.4, Summary** (13-4)
- One singleton per cluster on the oldest node; other nodes reach it through a proxy → h2 แอคเตอร์ตัวเดียว + h2 init (run).
- Relocation leaves a gap (about 18 s here) and the state is lost unless persisted → h2 ฆ่าโหนด + SVG (run, counter restarts at 1).
- Oldest means member the longest, not lowest IP → h3 (Pekko run).
- Singleton and SBR must be planned together (2 nodes + keep-majority leaves nothing) → h3 สองโหนด (run).
