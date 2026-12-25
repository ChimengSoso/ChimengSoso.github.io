# Coverage map · Understanding Distributed Systems · Chapter 19 "Data storage" (p.181-189)

Topics only, no book text. B numbers = ideas in the unit's digest (reads-scratch/uds19/digest.md). Status: filled 2026-12-25 by the writer, corrected by the fixer. Not built.

| Item | Ref | Where taught | Status |
|---|---|---|---|
| **Opening** |  |  |  |
| B1 One database machine gets slow | p.181 | 19-1 · h2 "ระหว่างที่น้ำไม่ท่วม" | taught |
| B2 More programs in front, more questions | p.181 | 19-1 · h2 "ระหว่างที่น้ำไม่ท่วม" | taught |
| B3 The database cannot be multiplied like the program | p.181 | 19-1 · h2 "ระหว่างที่น้ำไม่ท่วม" | taught |
| **19.1 Replication** |  |  |  |
| B4 One leader, many followers | p.181 | 19-1 · h2 "ให้สำเนาตามสด" | taught |
| B5 Copies for more reads | p.181 | 19-1 · h2 "ระหว่างที่น้ำไม่ท่วม" | taught |
| B6 Followers replay the leader's log | p.181 | 19-1 · h2 "ให้สำเนาตามสด" | taught |
| B7 Write-ahead log | p.181 | 19-1 · h2 "ให้สำเนาตามสด" | taught |
| B8 A follower comes back and catches up | p.181 | 19-1 · h2 "ให้สำเนาตามสด" | taught |
| B9 Writes only at the leader | p.181 | 19-1 · h2 "ให้สำเนาตามสด" | taught |
| B10 Sick follower left out | p.182 | 19-1 · h2 "ระหว่างที่น้ำไม่ท่วม" | taught |
| B11 Followers behind a load balancer | p.181 | 19-1 · h2 "ระหว่างที่น้ำไม่ท่วม" | taught |
| B12 A copy for heavy, rare work | p.182 | 19-1 · h2 "ระหว่างที่น้ำไม่ท่วม" | taught |
| B13 A follower takes over | p.182 | 19-1 · h2 "วันที่ต้องใช้มันจริง" | taught |
| B14 Asynchronous replication | p.182 | 19-1 · h2 "ใครต้องมีก่อน ถึงพูดว่า "รับแล้ว"" | taught |
| B15 When to say saved | p.182 | 19-1 · h2 "ใครต้องมีก่อน ถึงพูดว่า "รับแล้ว"" | taught |
| B16 Confirmed but lost | p.182-183 | 19-1 · h2 "ใครต้องมีก่อน ถึงพูดว่า "รับแล้ว"" | taught |
| B17 Shortest wait | p.182 | 19-1 · h2 "ใครต้องมีก่อน ถึงพูดว่า "รับแล้ว"" | taught |
| B18 The slowest follower sets the pace | p.183 | 19-1 · h2 "ใครต้องมีก่อน ถึงพูดว่า "รับแล้ว"" | taught |
| B19 Synchronous replication | p.183 | 19-1 · h2 "ใครต้องมีก่อน ถึงพูดว่า "รับแล้ว"" | taught |
| B20 More followers, more trouble | p.183 | 19-1 · h2 "ใครต้องมีก่อน ถึงพูดว่า "รับแล้ว"" | taught |
| B21 One missing follower stops writes | p.183 | 19-1 · h2 "ใครต้องมีก่อน ถึงพูดว่า "รับแล้ว"" | taught |
| B22 One synchronous reserve | p.183 | 19-1 · h2 "ใครต้องมีก่อน ถึงพูดว่า "รับแล้ว"" | taught |
| B23 PostgreSQL's default | p.183 | 19-1 · h2 "ใครต้องมีก่อน ถึงพูดว่า "รับแล้ว"" | taught |
| B24 Choice per follower | p.183 | 19-1 · h2 "ใครต้องมีก่อน ถึงพูดว่า "รับแล้ว"" | taught |
| B25 Rented databases | p.183 | 19-1 · h2 "วันที่ต้องใช้มันจริง" | taught |
| B26 Clients must find the new leader | p.183 | 19-1 · h2 "วันที่ต้องใช้มันจริง" | taught |
| B27 Promote and tell the others | p.183 | 19-1 · h2 "วันที่ต้องใช้มันจริง" | taught |
| B28 Notice that the leader is dead | p.183 | 19-1 · h2 "วันที่ต้องใช้มันจริง" | taught |
| B29 Moving tables buys time | p.183 | 19-1 · h2 "ระหว่างที่น้ำไม่ท่วม" | taught |
| B30 Every copy is whole | p.183 | 19-1 · h2 "ระหว่างที่น้ำไม่ท่วม" | taught |
| B31 Only cutting passes the limit | p.183 | 19-1 · h2 "ระหว่างที่น้ำไม่ท่วม" | taught |
| B32 Copies do not help writes | p.183 | 19-1 · h2 "ระหว่างที่น้ำไม่ท่วม" | taught |
| **19.2 Partitioning** |  |  |  |
| B33 Questions over several pieces | p.184 | 19-2 · h2 "ห้าคำถามของเช้าหนึ่ง" | taught |
| B34 Cutting helps reads and writes | p.184 | 19-2 · h2 "ห้าคำถามของเช้าหนึ่ง" | taught |
| B35 Where to cut, when to cut again | p.184 | 19-2 · h2 "ห้าคำถามของเช้าหนึ่ง" | taught |
| B36 Cutting inside the application | p.184 | 19-2 · h2 "ทำไมของเดิมไม่หั่นให้เอง" | taught |
| B37 Relational databases do not bring it | p.184 | 19-2 · h2 "ทำไมของเดิมไม่หั่นให้เอง" | taught |
| B38 Every piece needs copies | p.184 | 19-2 · h2 "ห้าคำถามของเช้าหนึ่ง" | taught |
| B39 Changes over two pieces need 2PC | p.184 | 19-2 · h2 "ห้าคำถามของเช้าหนึ่ง" | taught |
| B40 Normal form and dear disks | p.184 | 19-2 · h2 "เรื่องเดียวกัน จดไว้กี่ที่" | taught |
| B41 Made for one strong machine | p.184 | 19-2 · h2 "ทำไมของเดิมไม่หั่นให้เอง" | taught |
| B42 One place to correct | p.184 | 19-2 · h2 "เรื่องเดียวกัน จดไว้กี่ที่" | taught |
| B43 The price at asking: join | p.184 | 19-2 · h2 "เรื่องเดียวกัน จดไว้กี่ที่" | taught |
| B44 Prices have turned | p.184 | 19-2 · h2 "ทางแรก ยอมทิ้งบางอย่าง" | taught |
| B45 Joins and transactions are hard to spread | p.184 | 19-2 · h2 "ทำไมของเดิมไม่หั่นให้เอง" | taught |
| B46 Open source stores after the papers | p.185 | 19-2 · h2 "ทางแรก ยอมทิ้งบางอย่าง" | taught |
| B47 Firms build their own stores | p.184 | 19-2 · h2 "ทางแรก ยอมทิ้งบางอย่าง" | taught |
| **19.3 NoSQL** |  |  |  |
| B48 Bigtable and Dynamo | p.185 | 19-2 · h2 "ทางแรก ยอมทิ้งบางอย่าง" | taught |
| B49 First ones without SQL | p.185 | 19-2 · h2 "ทางแรก ยอมทิ้งบางอย่าง" | taught |
| B50 Relaxed promises | p.185 | 19-2 · h2 "ทางแรก ยอมทิ้งบางอย่าง" | taught |
| B51 Relational promises | p.185 | 19-2 · h2 "ทางแรก ยอมทิ้งบางอย่าง" | taught |
| B52 The name NoSQL | p.185 | 19-2 · h2 "ทางแรก ยอมทิ้งบางอย่าง" | taught |
| B53 Pairs or documents | p.185 | 19-2 · h2 "ทางแรก ยอมทิ้งบางอย่าง" | taught |
| B54 No joins, store together | p.185 | 19-2 · h2 "ทางแรก ยอมทิ้งบางอย่าง" | taught |
| B55 Search inside documents | p.185 | 19-2 · h2 "ทางแรก ยอมทิ้งบางอย่าง" | taught |
| B56 Document store | p.185 | 19-2 · h2 "ทางแรก ยอมทิ้งบางอย่าง" | taught |
| B57 Key-value store | p.185 | 19-2 · h2 "ทางแรก ยอมทิ้งบางอย่าง" | taught |
| B58 Fewer transactions, half true | p.185 | 19-2 · h2 "ทางแรก ยอมทิ้งบางอย่าง" | taught |
| B59 Cosmos DB in 2022 | p.185 | 19-2 · h2 "ทางแรก ยอมทิ้งบางอย่าง" | taught |
| B60 Limited transactions | p.185 | 19-2 · h2 "ทางแรก ยอมทิ้งบางอย่าง" | taught |
| B61 Refuse when the network splits | p.188 | 19-2 · h2 "ทางที่สอง ไม่ยอมทิ้ง" | taught |
| B62 NewSQL | p.188 | 19-2 · h2 "ทางที่สอง ไม่ยอมทิ้ง" | taught |
| B63 CockroachDB, Spanner | p.189 | 19-2 · h2 "ทางที่สอง ไม่ยอมทิ้ง" | taught |
| B64 The argument for NewSQL | p.188-189 | 19-2 · h2 "ทางที่สอง ไม่ยอมทิ้ง" | taught |
| B65 Nobody has 100% | p.189 | 19-2 · h2 "ทางที่สอง ไม่ยอมทิ้ง" | taught |
| B66 NoSQL needs more modelling | p.188 | 19-3 · h2 "เขียนคำถามก่อนเลือกตาราง" | taught |
| B67 Questions first | p.186, 188 | 19-3 · h2 "เขียนคำถามก่อนเลือกตาราง" | taught |
| B68 Relational is more flexible | p.188 | 19-3 · h2 "เขียนคำถามก่อนเลือกตาราง" | taught |
| B69 Drawbacks of both | p.186 | 19-3 · h2 "เขียนคำถามก่อนเลือกตาราง" | taught |
| B70 Data with relations fits too | p.186 | 19-3 · h2 "เขียนคำถามก่อนเลือกตาราง" | taught |
| B71 Relational can grow, with work | p.186 | 19-3 · h2 "เขียนคำถามก่อนเลือกตาราง" | taught |
| B72 Grows from the first day | p.186 | 19-3 · h2 "เขียนคำถามก่อนเลือกตาราง" | taught |
| B73 Key of one or two parts | p.186 | 19-3 · h2 "key สองท่อน" | taught |
| B74 Unique key, free fields | p.186 | 19-3 · h2 "key สองท่อน" | taught |
| B75 Items in a table | p.186 | 19-3 · h2 "key สองท่อน" | taught |
| B76 Sort key | p.186 | 19-3 · h2 "key สองท่อน" | taught |
| B77 Partition key | p.186 | 19-3 · h2 "key สองท่อน" | taught |
| B78 The book's example table | p.187 | 19-3 · h2 "key สองท่อน" | taught |
| B79 Scan | p.187 | 19-3 · h2 "ถามแบบไหนได้บ้าง" | taught |
| B80 Query | p.187 | 19-3 · h2 "ถามแบบไหนได้บ้าง" | taught |
| B81 Work on one item | p.186 | 19-3 · h2 "ถามแบบไหนได้บ้าง" | taught |
| B82 No joins in the program | p.187 | 19-3 · h2 "ถามแบบไหนได้บ้าง" | taught |
| B83 No joins in the store | p.187 | 19-3 · h2 "ถามแบบไหนได้บ้าง" | taught |
| B84 The relational way | p.188 | 19-3 · h2 "ถามแบบไหนได้บ้าง" | taught |
| B85 Same first part for what belongs together | p.187 | 19-3 · h2 "ถามแบบไหนได้บ้าง" | taught |
| B86 Several kinds in one table | p.187 | 19-3 · h2 "ถามแบบไหนได้บ้าง" | taught |
| B87 Local secondary index | p.188 | 19-3 · h2 "ธุรการถามจากอีกด้าน" | taught |
| B88 More indexes for more questions | p.188 | 19-3 · h2 "ธุรการถามจากอีกด้าน" | taught |
| B89 The index lags | p.188 | 19-3 · h2 "ธุรการถามจากอีกด้าน" | taught |
| B90 Global secondary index | p.188 | 19-3 · h2 "ธุรการถามจากอีกด้าน" | taught |
| B91 Read any copy or the leader | p.186 | 19-3 · h2 "ข้างใต้ของที่เช่ามา" | taught |
| B92 Two of three for a write | p.186 | 19-3 · h2 "ข้างใต้ของที่เช่ามา" | taught |
| B93 State machine replication inside | p.186 | 19-3 · h2 "ข้างใต้ของที่เช่ามา" | taught |
| B94 The DynamoDB Book | p.188 | 19-3 · h2 "เขียนคำถามก่อนเลือกตาราง" | taught |
| B95 DynamoDB is not Dynamo | p.186 | 19-3 · h2 "ข้างใต้ของที่เช่ามา" | taught |
