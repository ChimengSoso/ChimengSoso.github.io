# Coverage map · Akka in Action, 2nd ed. · Chapter 11 "Akka ports"

Book pages p.217-237 (PDF pages 241-261; book page = PDF page - 24). Titles and page ranges only, no book text.
Episodes: `chapter-11-1` (opener, 11.1-11.1.4: server, path, directives, complete, tilde/concat, failing), `chapter-11-2` (11.1.5-11.1.6: marshalling and the HTTP port to the sharded container), `chapter-11-3` (11.2-11.2.7 gRPC, closing bridge, Summary).
Code: the book's listings fixed to compile (slips listed in each episode's expander and in ch11-run.md). Run on Akka 2.6.20 + akka-http 10.2.9 + sbt-akka-grpc 2.1.6 (Scala 2.13.16) and Pekko 1.7.1 + pekko-http 1.1.0 + pekko-grpc-sbt-plugin 1.1.1 (Scala 2.13.18), Java 22, Windows 11, curl and grpcurl 1.9.3, 2026-12-03. Ports 31080-31082 instead of the book's 8080. Run notes: `.reads-src/akka-in-action/ch11-run.md` (gitignored).
Status: filled 2026-12-03 by the writer. 28 rows: 24 taught, 4 brief, 0 expander-only, 0 skipped. Reading minutes (body Thai chars incl. quiz / 1050): 7, 5, 8 (after the review-panel fixes).

| Item | Pages | Where taught | Status |
|---|---|---|---|
| Chapter opener + "This chapter covers" (send messages from outside; HTTP and gRPC servers) | p.217 | 11-1 · opening paragraphs + h2 "port คือประตูให้ข้างนอกเข้ามา" | taught |
| 11.1 Akka HTTP (built on Streams; DSL hides Source/Flow/Sink; module covers client, server, JSON, caching; chapter uses only the server) | p.217-218 | 11-1 · h2 "port คือประตูให้ข้างนอกเข้ามา" | taught (the module feature list was cut by the review panel: nothing in the chapter uses it) |
| NOTE: source code chapter11a / 11b / 11c | p.218, p.228, p.233 | 11-1 expander (chapter11a run command) + 11-3 build listing (chapter11b) | brief (repository pointer; the three-project sentence was cut by the review panel) |
| 11.1.1 Akka HTTP servers (process listening on a port; four primitives; /ping -> pong) | p.218 | 11-1 · h2 "เซิร์ฟเวอร์ตัวแรก: /ping ตอบ pong" | taught |
| 11.1.2 The path (Route, path, get, complete; bind with newServerAt; Future binding; graceful stop with StdIn/unbind/terminate; execution context; Listing 11.1; run command and curl) | p.218-220 | 11-1 · h2 "เซิร์ฟเวอร์ตัวแรก" (run: 200 pong, plus 405 and 404 not in the book) + h3 "ปิดให้เรียบร้อย" | taught (missing imports in Listing 11.1 noted) |
| 11.1.3 Directives (general shape, extraction optional, five kinds of work, chapter shows the last three) | p.220 | 11-1 · h2 "directive: ด่านที่ request ต้องผ่าน" | taught |
| 11.1.4 Route directives intro (routes as tree branches, request traverses until complete or fail) | p.221 | 11-1 · h2 "directive..." + own route tree SVG | taught |
| The complete method (default 200 OK; HttpResponse, status 201 with JSON entity, StatusCodes.OK with headers; defaults text/plain UTF-8) | p.221 | 11-1 · h2 "complete ตอบได้หลายแบบ" (run: three forms) | taught (third form does not compile as printed; header ignored at runtime, both from run) |
| Traversing the route (reject and try the next; tilde adds post; fake storing op) | p.221 | 11-1 · h2 "หลายทางในเส้นเดียว: ~ กับ concat" (run) | taught |
| Tilde not recommended; forgetting it compiles and keeps only the last; concat with commas; forgotten comma fails to compile | p.222 | 11-1 · same h2 (run: forgotten tilde -> GET 405, forgotten comma -> compile error) | taught |
| Nested paths with concat (path a containing path b and path e) | p.222 | 11-1 · h3 "path ซ้อน path: ทำไม /a/b ได้ 404" (run: every /a/b call 404; pathPrefix fixes it) | taught (book's snippet corrected from the run) |
| Running HttpServerConcat via sbt chapter11a/run option [2] | p.222 | 11-1 · expander "ผมแก้อะไรจากเล่ม" | brief (run via java -cp instead) |
| Failing (ExceptionHandler; exceptions bubble outward; default handler 500; failWith; JVM cost of exceptions and stack traces; extractUri, extractEntity; Listing 11.2; option [3]; keep trying) | p.223-224 | 11-1 · h2 "เมื่อ route พัง" (run: 10 calls 4 ok 6 handled; no handler -> 500 text; handled error is 200) | taught |
| 11.1.5 Marshalling and unmarshalling (loose synonym of serialization; RPC context; JSON UTF-8; akka-http-spray-json / spray-json) | p.224 | 11-2 · h2 "marshalling: แปลงของในโปรแกรมเป็นข้อความที่ส่งได้" | taught |
| Implicit resolution, Marshaller[A, B], SprayJsonSupport and DefaultJsonProtocol imports, basic types | p.224 | 11-2 · same h2 | taught |
| Formatter for a custom class, jsonFormat2/3/4 by constructor arity | p.224 | 11-2 · h2 "สอน spray-json ให้รู้จัก Cargo" | taught (printed `jsonFormat2(Cargo("bigBag",1))` corrected) |
| JsonFormat vs RootJsonFormat (root of a composed class; use Root everywhere vs align with domain) | p.224-225 | 11-2 · h3 "JsonFormat กับ RootJsonFormat" | taught |
| 11.1.6 HTTP communicating with actors (chapter 10 container without persistence; Listing 11.3; expected curl session) | p.225-226 | 11-2 · h2 "ตู้คอนเทนเนอร์ที่เรียกผ่าน HTTP" (run: exact book output) | taught (Listing 11.3 slips in expander) |
| Transforming the request (parameters directive; tell vs ask choice; ShardingEnvelope) | p.226 | 11-2 · h2 "ขาเข้า: parameters แล้ว tell" + own SVG (both paths) | taught |
| Transforming the response (cargoFormat, cargosFormat), unmarshalling with entity(as[...]) and why it does not fit here | p.226-227 | 11-2 · h2 "ขาออก: ask แล้วตอบเป็น JSON" + h3 "entity(as[...])" | taught (entity not run; said so) |
| GET with entityRefFor, ask, mapTo, complete(Future); Listing 11.4 | p.227-228 | 11-2 · h2 "ขาออก..." + h2 "ประกอบเป็นแอป" (run: extra cases 400/404, unknown id -> empty list; cluster config the book omits) | taught |
| 11.2 Akka gRPC (server and client; client in ch.16; HTTP/2; code from .proto; Protocol Buffers + RPC) + 11.2.1 Protocol Buffers (IDL, compiler, serializers, compact and fast, schema evolution) | p.228-229 | 11-3 · h2 "gRPC: ตกลงหน้าตาข้อความกันก่อน" | taught |
| 11.2.2 The RPC side (HTTP/2 multiplexing, walkie-talkie vs WhatsApp, four call patterns) | p.229 | 11-3 · h2 "HTTP/2 และการเรียกสี่แบบ" + own SVG | taught (streaming patterns described only, not run) |
| 11.2.3 Plugin and .proto (plugins.sbt, four dependencies, enablePlugins, Listing 11.5, type mapping, java_package, java_outer_classname, no Akka in .proto, generated classes, Listing 11.6 unary descriptor) | p.229-231 | 11-3 · h2 "เขียน .proto แล้วให้ plugin สร้างโค้ด" (run: real generated files list) | taught (book's list of generated classes corrected from the run) |
| 11.2.4 Akka gRPC in action (ContainerServiceImpl, Future.successful, reflection, ContainerServiceHandler, Listing 11.7, no formatters) + 11.2.5 Running (grpcurl -plaintext, -d, service/rpc) | p.231-233 | 11-3 · h2 "เซิร์ฟเวอร์ gRPC ตัวแรก" + h3 "รันตามเล่มแล้วเงียบ" (run: needs enable-http2 on Akka; Pekko not) | taught |
| 11.2.6 gRPC with an actor (Listing 11.8 proto, CargoEntity vs reuse of Cargo, repeated -> Seq, ContainerServiceImplSharding, addCargo always true, Listing 11.9 getCargos conversion, mapTo returns Future, Listing 11.10) + 11.2.7 Running | p.233-236 | 11-3 · h2 "ต่อ gRPC เข้ากับตู้" (run: exact book output; empty entity -> {}) | taught (two proto slips fixed) |
| Closing bridge (HTTP/1 and HTTP/2 servers; next chapter the betting house) | p.236 | 11-3 · last paragraph before the expanders | brief |
| Summary | p.237 | 11-3 · expander "บทสรุปของเล่ม (p.237)" | brief (the book recap adds nothing new; one-line pointer to the three topics, review panel 2026-12-03) |

## Key points per section (our words) and where they land

**Opener, 11.1-11.1.4** (11-1)
- Until now we typed into sbt; a port is a server that lets outside programs reach the actors → h2 port คือประตู.
- An Akka HTTP server is an ActorSystem listening on a host and port with a Route bound to it → h2 เซิร์ฟเวอร์ตัวแรก (run: pong).
- Binding is a Future; Enter unbinds then terminates the system → h3 ปิดให้เรียบร้อย (run: exit 0 + CoordinatedShutdown).
- A route is a tree of directives; a non-matching directive rejects and the next is tried; leftover rejections become 405 or 404 → h2 directive + SVG (run: 405/404).
- complete builds the response; status, content type and entity can be set → h2 complete ตอบได้หลายแบบ (run).
- Use concat with commas instead of ~ because a forgotten ~ compiles and silently drops routes → h2 ~ กับ concat (run).
- path matches the whole remaining path, so nesting needs pathPrefix → h3 path ซ้อน path (run).
- An ExceptionHandler turns exceptions into a chosen answer; without one the client gets a bare 500 → h2 เมื่อ route พัง (run).

**11.1.5-11.1.6** (11-2)
- Marshalling turns objects into JSON text through implicit Marshallers found by import → h2 marshalling.
- jsonFormatN takes the case class companion; N = number of fields → h2 สอน spray-json.
- The port converts query parameters into an actor message and tells the shard region; the reply is immediate → h2 ขาเข้า + SVG (run).
- GET asks the entity, gets a Future of Cargos, complete turns it into JSON → h2 ขาออก (run: exact output).
- Sharding still needs cluster config the book does not print → h2 ประกอบเป็นแอป (run).

**11.2-Summary** (11-3)
- gRPC = Protocol Buffers (.proto contract, generated code) + RPC over HTTP/2 → h2 gRPC.
- HTTP/2 multiplexes many calls on one connection; four call patterns → h2 HTTP/2 + SVG.
- The plugin generates messages, a service trait, a client and a handler → h2 เขียน .proto (run: real list).
- Implement the trait, wrap with the handler (+ reflection), bind like a route; Akka HTTP 10.2.9 needs HTTP/2 switched on → h2 เซิร์ฟเวอร์ gRPC ตัวแรก + h3 (run).
- The gRPC port to the container is the same tell/ask idea plus converting actor types to proto types → h2 ต่อ gRPC เข้ากับตู้ (run).
