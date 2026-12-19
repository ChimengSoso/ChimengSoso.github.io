# Bootstrapping Microservices (2nd ed.) · โครงตอน

Ashley Davis · Manning 2024 · `license: 'copyrighted'` · ธีม `terminal` · book id `bootstrapping-microservices`
ข้อความที่ถอดจาก PDF อยู่ใน `.reads-src/bootstrapping-microservices/` (gitignored ห้าม commit)
เลขหน้าในไฟล์นี้ = เลขหน้าที่พิมพ์ในเล่ม (หน้า PDF = เลขหน้าเล่ม + 28)

## สารบัญ (หัวข้อหลักต่อบท)
1. Why microservices? (หน้า 1-25) · 1.1 practical · 1.4 managing complexity · 1.5 what is a microservice · 1.6 microservices application · 1.7 monolith · 1.8 why now · 1.9 benefits · 1.10 drawbacks · 1.11 modern tooling · 1.12 not just microservices · 1.13 spectrum · 1.14 design (DDD, DRY, size) · 1.15 FlixTube
2. Creating your first microservice (26-56) · Node.js · dev environment (Git, VS Code, Node) · HTTP server for video streaming (Express, config, production, live reload)
3. Publishing your first microservice (57-88) · container vs image · why Docker · Dockerfile · build/run/debug container · private registry (Azure) · push/boot from registry
4. Data management (89-128) · Docker Compose · file storage (Azure Storage, video-storage service) · MongoDB · database-per-microservice
5. Communication between microservices (129-168) · history microservice · live reload in Compose · direct messaging (HTTP POST) · indirect messaging (RabbitMQ, single/multiple recipients, emergent behavior)
6. The road to production (169-202) · Kubernetes (pods, nodes, deployments, services) · local Kubernetes · kubectl · managed cluster on Azure · Azure CLI · deploy to production
7. Infrastructure as code (203-231) · Terraform · resource group · state · container registry · variables · Kubernetes cluster · destroy
8. Continuous deployment (232-265) · CI vs CD · GitHub Actions workflows · automated tests in CI · templated deployment config · secrets · deploy pipeline
9. Automated testing (266-305) · Jest (unit, mocking) · unit tests for metadata service · integration tests (MongoDB fixtures) · end-to-end with Playwright · tests in CI/CD
10. Shipping FlixTube (306-343) · FlixTube services + monorepo · run/test in dev · deep dive (gateway, UI, streaming, upload) · deploy local, manual prod, CD
11. Healthy microservices (344-380) · logging, error handling, log aggregation, observability, health checks · debugging · reliability (redundancy, fault isolation, fault tolerance)
12. Pathways to scalability (381-422) · scaling dev process (teams, repos, meta-repo, environments) · scaling performance (vertical/horizontal, elastic, database) · rolling/blue-green · security · refactoring a monolith · spectrum · budget

## แผนตอน (1 บท = 1 ตอน, href `chapter-N/`)
| ตอน | บท | สถานะ |
|---|---|---|
| chapter-1 | 1 | draft (ยังไม่มีวิดีโอ) |
| chapter-2 ... chapter-12 | 2-12 | soon |

## บทที่อาจต้องแตกเป็นสองตอนทีหลัง
- บท 4 (40 หน้า): Compose + storage / database
- บท 5 (40 หน้า): direct (HTTP) / indirect (RabbitMQ)
- บท 9 (40 หน้า): Jest unit + integration / Playwright end-to-end
- บท 10 (38 หน้า): deep dive / deployment
- บท 12 (42 หน้า): scaling dev + performance / changes, security, refactoring
- เกณฑ์: เนื้อหาเล่าใหม่เกิน ~4,000 ตัวอักษรไทยเมื่อไรให้แตก (แก้ `chapters` ใน reads.ts เป็น [n] ทั้งสองตอน)

## โค้ด
- บท 1, 11, 12 ไม่มี repo · บทอื่นยกจาก repo ของเล่มได้พร้อมเครดิต + ลิงก์ไฟล์ต้นทาง (ดู docs/reads-handoff.md)
