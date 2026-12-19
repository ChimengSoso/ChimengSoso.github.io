# Akka in Action (2nd ed.) · standing notes for every episode

## Akka and Apache Pekko

- Every episode points out the Pekko equivalent where it differs (package, module, config key, feature). If a book feature has no Pekko counterpart, say so in one line.
- Code runs on both when there is code: the Akka version the book uses (2.6.20, Apache 2.0) and Apache Pekko from Maven Central, both run for real; show the diff that matters and both real outputs. No credentials, no commercial repositories, no license keys.
- Chapter 1 reference run: `TeamChat` on Akka 2.6.20 and on Pekko 1.7.1 (Scala 2.13.16, sbt 1.9.9, Java 22, 2026-12-02). The diff was one dependency line and two imports; the actor path prefix changed from `akka://` to `pekko://`. With logback 1.2.11, Pekko prints SLF4J warnings (slf4j 2 provider missing); program output is unaffected.

## Verified license facts (checked 2026-12-02)

| Fact | Source |
|---|---|
| Lightbend announced the license change on 7 Sep 2022; Business Source License 1.1 starting with Akka 2.7 | https://akka.io/blog/lightbend-changes-its-software-licensing-model-for-akka-technology |
| BSL allows development and non-production use free; production use needs a commercial license from Lightbend | https://akka.io/bsl-license-faq |
| At announcement: organizations under $25M annual revenue get a $0 commercial license for production (current FAQ no longer states this threshold) | announcement above; https://akka.io/bsl-license-faq |
| Each BSL version converts to Apache 2.0 three years after its release | both pages above |
| From Oct 2024, new Akka releases need a license key in production (pre-production free; free production keys for open source, startups, academia, personal) | https://akka.io/blog/akka-license-keys-and-no-spam-promise |
| Akka 2.6 is Apache 2.0 | https://doc.akka.io/docs/akka/2.6/project/licenses.html |
| Pekko 1.0.0 is based on Akka 2.6.20 | https://pekko.apache.org/docs/pekko/1.0/release-notes/index.html |
| Pekko (incubating) 1.0.0 announced 14 Jul 2023 (core modules) | https://mail-archive.com/announce@apache.org/msg08350.html |
| ASF announced Pekko as a top-level project on 16 May 2024 | https://news.apache.org/foundation/entry/apache-software-foundation-announces-new-top-level-project-apache-pekko |
| Latest Pekko on Maven Central at check time: 1.7.1 (1.x) and 2.0.0 | https://repo1.maven.org/maven2/org/apache/pekko/pekko-actor-typed_2.13/maven-metadata.xml |

Not confirmed from a primary source: the exact end date of Akka 2.6 security fixes (a forum post says Sep 2023), whether the $25M threshold still applies today, and the exact board date of Pekko's graduation (the Incubator page lists 2024-03-20; the press release is 2024-05-16). Re-check before quoting these.
