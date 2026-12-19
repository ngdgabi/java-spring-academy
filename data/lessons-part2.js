window.ACADEMY_LESSONS_PART2 = [
  {
    "id": "java-28",
    "num": 28,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Spring `JdbcClient` & paraméterezett SQL (SQLi-védelem)",
      "en": "Spring `JdbcClient` & Safe Parameterized SQL",
      "zh": "Spring `JdbcClient` 与防注入参数化 SQL"
    },
    "summary": {
      "hu": "Nevesített `:name` paraméterek és 1-soros leképezés Java `record`-okra.",
      "en": "Named `:name` SQL bindings mapped straight onto Java `record`s with zero boilerplate.",
      "zh": "命名参数 `:name` 绑定防 SQL 注入，一行映射为 Java `record`。"
    },
    "agenticNote": {
      "hu": "A Spring `JdbcClient` nevesített `:param` kötése teljesen kizárja az SQL injekciót, miközben tiszta `Optional<T>`-t ad vissza!",
      "en": "Spring's `JdbcClient` binds `:param` safely against SQLi and returns clean `Optional<T>`!",
      "zh": "Spring `JdbcClient` 命名参数彻底防注入，并原生返回清爽的 `Optional<T>`！"
    },
    "code": "public class Main {\n    public static void main(String[] args) {\n        String sql = \"SELECT name, temp_c FROM readings WHERE name = :station\";\n        String param = \"Park\";\n        System.out.println(sql + \" [station=\" + param + \"]\");\n    }\n}",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "binding",
            "v": ":station (named parameter)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Soha ne használj `\"... WHERE name = '\" + user + \"'\"` összefűzést!",
          "en": "Never concatenate user or LLM strings into SQL—always bind named parameters!",
          "zh": "绝对禁止把外部或大模型字符串拼进 SQL，必须使用命名参数绑定！"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "mapping",
            "v": ".query(Station.class).optional()"
          }
        ],
        "out": [
          "SELECT name, temp_c FROM readings WHERE name = :station [station=Park]"
        ],
        "explain": {
          "hu": "A `.query(Station.class).optional()` automatikusan Java `record`-ra képezi le a sort.",
          "en": "`.query(Station.class).optional()` maps columns directly to your Java `record`.",
          "zh": "`.query(Station.class).optional()` 直接将结果集映射为 Java `record`。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "pool",
            "v": "HikariCP managed"
          }
        ],
        "out": [
          "SELECT name, temp_c FROM readings WHERE name = :station [station=Park]"
        ],
        "explain": {
          "hu": "A HikariCP kapcsolatpool és `@Transactional` gondoskodik az atomikus tranzakciókról.",
          "en": "HikariCP pooling + `@Transactional` provide safe, fast database access.",
          "zh": "搭配 HikariCP 连接池与 `@Transactional` 保障事务一致性。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért biztonságos a Spring `JdbcClient.sql(\"SELECT ... WHERE name = :n\").param(\"n\", user)` hívás?",
        "en": "Why is `JdbcClient.sql(\"SELECT ... WHERE name = :n\").param(\"n\", user)` safe against SQL injection?",
        "zh": "为什么 `JdbcClient` 的 `.param(\"n\", user)` 能防范 SQL 注入？"
      },
      "opts": [
        {
          "hu": "JDBC `PreparedStatement` paraméterként köti be `user`-t adatként, nem végrehajtható SQL kódként",
          "en": "Binds `user` via a JDBC `PreparedStatement` as pure data, never executable SQL syntax",
          "zh": "底层通过 JDBC `PreparedStatement` 将其严格作为纯数据绑定，绝不解析为 SQL 语法"
        },
        {
          "hu": "Törli az összes számot a stringből",
          "en": "Strips digits from the string",
          "zh": "去除所有数字"
        },
        {
          "hu": "Csak read-only fájlokat olvas",
          "en": "Reads static files only",
          "zh": "只读静态文件"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Minden Spring JDBC / JPA / Spring Data lekérdezésben kötelező a paraméter-kötés.",
        "en": "Parameterized binding is mandatory across JDBC, JPA, and Spring Data repositories.",
        "zh": "所有 JDBC、JPA 与 Spring Data 查询都必须使用参数绑定。"
      }
    }
  },
  {
    "id": "java-29",
    "num": 29,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Spring Security & időzítés-biztos API-kulcs ellenőrzés",
      "en": "Spring Security & Constant-Time Key Checks",
      "zh": "Spring Security 与恒定时间密钥校验"
    },
    "summary": {
      "hu": "Időzítés-biztos `MessageDigest.isEqual` és stateless REST/MCP API védelem.",
      "en": "Constant-time `MessageDigest.isEqual` and stateless API/MCP bearer protection.",
      "zh": "使用恒定时间 `MessageDigest.isEqual` 保护无状态 REST 与 MCP 接口。"
    },
    "agenticNote": {
      "hu": "API-kulcs és Stripe webhook-aláírás ellenőrzésénél mindig `MessageDigest.isEqual`-t használj `String.equals` helyett!",
      "en": "Always compare API keys and webhook HMACs with `MessageDigest.isEqual`, never `String.equals`!",
      "zh": "比对 API 密钥与 Webhook 签名时务必使用 `MessageDigest.isEqual`，切勿用 `String.equals`！"
    },
    "code": "import java.nio.charset.StandardCharsets;\nimport java.security.MessageDigest;\n\npublic class Main {\n    static boolean keyMatches(String provided, String expected) {\n        return MessageDigest.isEqual(provided.getBytes(StandardCharsets.UTF_8), expected.getBytes(StandardCharsets.UTF_8));\n    }\n    public static void main(String[] args) {\n        System.out.println(\"auth_ok=\" + keyMatches(\"ngd-key\", \"ngd-key\"));\n    }\n}",
    "steps": [
      {
        "line": 5,
        "state": [
          {
            "k": "crypto",
            "v": "MessageDigest.isEqual (constant-time)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `String.equals` az első eltérő karakternél visszatér — a `MessageDigest.isEqual` mindig végigfut állandó időben.",
          "en": "`String.equals` short-circuits on the first mismatch; `MessageDigest.isEqual` runs in constant time.",
          "zh": "`String.equals` 遇首个不同字符即退出，而 `MessageDigest.isEqual` 恒定时间比对防侧信道。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "auth_ok",
            "v": "true"
          }
        ],
        "out": [
          "auth_ok=true"
        ],
        "explain": {
          "hu": "Spring Security `SecurityFilterChain`-ben stateless módban (`SessionCreationPolicy.STATELESS`) védi az API-t.",
          "en": "Plugs cleanly into a stateless Spring Security `SecurityFilterChain`.",
          "zh": "可优雅集成至无状态 Spring Security 过滤器链。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "charset",
            "v": "StandardCharsets.UTF_8"
          }
        ],
        "out": [
          "auth_ok=true"
        ],
        "explain": {
          "hu": "Mindig explicit `StandardCharsets.UTF_8`-at adj meg `.getBytes()`-nál!",
          "en": "Always pass explicit `StandardCharsets.UTF_8` to `.getBytes()`!",
          "zh": "调用 `.getBytes()` 时务必显式传入 `StandardCharsets.UTF_8`！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért használunk `MessageDigest.isEqual(a, b)`-t `String.equals`-szal szemben API-kulcs összehasonlításnál Java-ban?",
        "en": "Why use `MessageDigest.isEqual(a, b)` over `String.equals` for secret comparison in Java?",
        "zh": "在 Java 中比对密钥时为何要用 `MessageDigest.isEqual(a, b)` 替代 `String.equals`？"
      },
      "opts": [
        {
          "hu": "Állandó idejű összehasonlítással kivédi a timing side-channel támadásokat",
          "en": "Performs constant-time comparison to defeat timing side-channel attacks",
          "zh": "恒定时间比对，彻底防范计时侧信道攻击"
        },
        {
          "hu": "Kétszer gyorsabb",
          "en": "Twice as fast",
          "zh": "速度快两倍"
        },
        {
          "hu": "Kis/nagybetű független",
          "en": "Case-insensitive",
          "zh": "忽略大小写"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A Java standard könyvtár beépített, hivatalos timing-safe összehasonlító függvénye.",
        "en": "Java's built-in standard-library constant-time byte array comparator.",
        "zh": "Java 标准库内置的官方恒定时间字节数组比较方法。"
      }
    }
  },
  {
    "id": "java-30",
    "num": 30,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Spring Bean Validation (`@Valid`, `@NotBlank`, `@Range`)",
      "en": "Bean Validation (`@Valid`) on Java Records",
      "zh": "Java Record 上的 Bean Validation (`@Valid`)"
    },
    "summary": {
      "hu": "Deklaratív bemenet-validáció REST és MCP DTO-kon egyetlen annotációval.",
      "en": "Declarative DTO validation on Java records returning clean 400 `ProblemDetail` errors.",
      "zh": "在 Java Record 上使用声明式校验注解，自动返回规范 400 错误。"
    },
    "agenticNote": {
      "hu": "A `@Valid` rekordok már a kontroller belépése előtt elutasítják a hibás paramétereket — kevesebb `if` kód, kevesebb bug!",
      "en": "`@Valid` records reject malformed payloads before controller logic even runs!",
      "zh": "`@Valid` 记录类在进入控制器逻辑前就拦截非法请求体，大幅减少防御性 `if` 代码！"
    },
    "code": "record WeatherReq(String city, int days) {\n    WeatherReq {\n        if (city == null || city.length() < 2) throw new IllegalArgumentException(\"city >= 2 chars\");\n        if (days < 1 || days > 7) throw new IllegalArgumentException(\"days 1..7\");\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        var r = new WeatherReq(\"Budapest\", 5);\n        System.out.println(\"Validated: \" + r);\n    }\n}",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "constraints",
            "v": "city>=2, days 1..7"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Jakarta Validation (`@NotBlank`, `@Min(1)`, `@Max(7)`) + kompakt konstruktor kettős védelmet ad.",
          "en": "Jakarta Bean Validation paired with compact constructors guards both HTTP and internal callers.",
          "zh": "Jakarta 校验注解叠加紧凑构造函数，同时保护外部 HTTP 与内部调用。"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "r",
            "v": "Budapest, 5 days"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Érvénytelen objektum egyszerűen nem jöhet létre a JVM memóriájában!",
          "en": "An invalid `WeatherReq` instance literally cannot exist on the JVM heap!",
          "zh": "非法的 `WeatherReq` 实例在 JVM 堆上根本无法被构造出来！"
        }
      },
      {
        "line": 10,
        "state": [
          {
            "k": "out",
            "v": "Validated: WeatherReq[city=Budapest, days=5]"
          }
        ],
        "out": [
          "Validated: WeatherReq[city=Budapest, days=5]"
        ],
        "explain": {
          "hu": "Erős domén-invariánsok 5 sorban.",
          "en": "Strong domain invariants in 5 clean lines.",
          "zh": "仅 5 行代码守住强领域不变量。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi történik Spring Boot 3.4-ben, ha egy `@Valid` annotált `@RequestBody` Java `record` nem felel meg a validációs szabályoknak?",
        "en": "In Spring Boot 3.4, what happens when a `@Valid @RequestBody` record fails validation?",
        "zh": "在 Spring Boot 3.4 中，标有 `@Valid` 的 `@RequestBody` 校验失败时会怎样？"
      },
      "opts": [
        {
          "hu": "A Spring `400 Bad Request` (`ProblemDetail`) választ ad vissza anélkül, hogy a kontroller metódus lefutna",
          "en": "Spring rejects the request with `400 Bad Request` before the controller method body executes",
          "zh": "Spring 在控制器方法体执行前直接返回 `400 Bad Request` 拦截请求"
        },
        {
          "hu": "Csendben `null`-ra állítja a hibás mezőt",
          "en": "Silently sets invalid fields to `null`",
          "zh": "静默将非法字段设为 `null`"
        },
        {
          "hu": "500-as hibával leállítja a szervert",
          "en": "Shuts down the JVM",
          "zh": "直接关闭 JVM"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A deklaratív validáció megakadályozza, hogy szennyezett adatok jussanak az üzleti vagy adatbázis rétegbe.",
        "en": "Declarative validation stops bad payloads at the HTTP boundary.",
        "zh": "声明式校验将脏数据彻底挡在 HTTP 边界之外。"
      }
    }
  },
  {
    "id": "java-31",
    "num": 31,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Spring Boot Actuator & Micrometer telemetria",
      "en": "Spring Boot Actuator & Micrometer Metrics",
      "zh": "Spring Boot Actuator 与 Micrometer 可观测性"
    },
    "summary": {
      "hu": "Kész `/actuator/health`, `/actuator/prometheus` és egyedi LLM token/latency metrikák.",
      "en": "Production `/actuator/health`, Prometheus metrics, and custom LLM token/latency timers.",
      "zh": "开箱即用的健康检查探针、Prometheus 指标与自定义 LLM 延迟/token 计量。"
    },
    "agenticNote": {
      "hu": "A `@Observed(name = \"agent.tool\")` annotáció 1 sorban ad OpenTelemetry tracet és Micrometer latency timert minden Spring ágenshez!",
      "en": "A single `@Observed(name = \"agent.tool\")` emits both OpenTelemetry spans and Micrometer timers!",
      "zh": "单个 `@Observed` 注解同时产出 OpenTelemetry 链路追踪与 Micrometer 耗时指标！"
    },
    "code": "public class Main {\n    public static void main(String[] args) {\n        long t0 = System.nanoTime();\n        int sum = 0; for (int i = 0; i < 1000; i++) sum += i;\n        long us = (System.nanoTime() - t0) / 1_000;\n        System.out.println(\"metric=agent.tool.latency us=\" + us + \" sum=\" + sum);\n    }\n}",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "clock",
            "v": "System.nanoTime() (monotonic)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Micrometer `Timer` belül pontosan ugyanígy monoton `System.nanoTime()`-ot használ.",
          "en": "Micrometer `Timer` uses monotonic `System.nanoTime()` under the hood.",
          "zh": "Micrometer `Timer` 底层同样采用单调时钟 `System.nanoTime()`。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "endpoints",
            "v": "/actuator/health/liveness & readiness"
          }
        ],
        "out": [
          "metric=agent.tool.latency us=12 sum=499500"
        ],
        "explain": {
          "hu": "A Kubernetes liveness és readiness próbák gyárilag támogatottak Spring Boot 3.4-ben.",
          "en": "Kubernetes liveness/readiness probes ship built into Spring Boot 3.4 Actuator.",
          "zh": "Spring Boot 3.4 Actuator 原生内置 Kubernetes 存活与就绪探针。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "security",
            "v": "never expose /actuator/env publicly!"
          }
        ],
        "out": [
          "metric=agent.tool.latency us=12 sum=499500"
        ],
        "explain": {
          "hu": "Produkcióban csak `health` és `info` legyen publikus — az `env`/`heapdump` mindig belső porton vagy védve!",
          "en": "In production, expose only `health`/`info` publicly—protect `env` and `heapdump` strictly!",
          "zh": "生产环境切勿公网暴露 `/actuator/env` 或 `heapdump`，仅开放必要健康探针！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért veszélyes a `management.endpoints.web.exposure.include=*` beállítás egy publikus Spring Boot szerveren?",
        "en": "Why is setting `management.endpoints.web.exposure.include=*` dangerous on a public Spring Boot server?",
        "zh": "在公网 Spring Boot 服务中配置 `management.endpoints.web.exposure.include=*` 为何极度危险？"
      },
      "opts": [
        {
          "hu": "Kiteszi az érzékeny `/actuator/env`, `/actuator/beans` és `/actuator/heapdump` végpontokat, amelyek titkokat szivárogtathatnak",
          "en": "Exposes sensitive endpoints like `env`, `beans`, and `heapdump` that can leak secrets and memory",
          "zh": "会暴露 `env`、`beans`、`heapdump` 等高危端点，极易泄漏密钥与内存数据"
        },
        {
          "hu": "Lelassítja a JSON parszolást",
          "en": "Slows down JSON parsing",
          "zh": "拖慢 JSON 解析"
        },
        {
          "hu": "Letiltja a virtuális szálakat",
          "en": "Disables virtual threads",
          "zh": "禁用虚拟线程"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Mindig explicit engedélylistát használj (`include=health,info,prometheus`) és zárd belső hálózatra!",
        "en": "Always allowlist only needed endpoints (`health,info,prometheus`) and restrict metrics to internal networks!",
        "zh": "务必按白名单精简暴露端点并限制在内网访问！"
      }
    }
  },
  {
    "id": "java-32",
    "num": 32,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Spring Boot Graceful Shutdown & Konténer életciklus",
      "en": "Spring Boot Graceful Shutdown (`server.shutdown=graceful`)",
      "zh": "Spring Boot 优雅停机（`server.shutdown=graceful`）"
    },
    "summary": {
      "hu": "Spring Boot 3.4 alapértelmezett graceful shutdown: aktív kérések lezárása SIGTERM esetén.",
      "en": "Spring Boot 3.4 enables graceful shutdown by default so in-flight requests drain cleanly on SIGTERM.",
      "zh": "Spring Boot 3.4 默认开启优雅停机，收到 SIGTERM 时自动排空在途请求。"
    },
    "agenticNote": {
      "hu": "Állíts be `spring.lifecycle.timeout-per-shutdown-phase=20s` értéket, hogy a futó ágens-lépések tisztán elmentsék állapotukat deploynál!",
      "en": "Configure `spring.lifecycle.timeout-per-shutdown-phase=20s` so active agent turns flush state cleanly!",
      "zh": "配置 `spring.lifecycle.timeout-per-shutdown-phase=20s`，确保滚动发布时在途智能体任务安全落盘！"
    },
    "code": "public class Main {\n    public static void main(String[] args) {\n        Runtime.getRuntime().addShutdownHook(new Thread(() -> {\n            System.err.println(\"[shutdown] draining in-flight agent tasks\");\n        }));\n        System.out.println(\"Graceful shutdown hook registered\");\n    }\n}",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "hook",
            "v": "JVM SIGTERM shutdown hook"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Spring Boot 3.4-ben a `server.shutdown=graceful` már alapértelmezett!",
          "en": "Spring Boot 3.4 enables `server.shutdown=graceful` out of the box!",
          "zh": "Spring Boot 3.4 开箱即默认启用 `server.shutdown=graceful`！"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "drain",
            "v": "new traffic refused, active finishes"
          }
        ],
        "out": [
          "Graceful shutdown hook registered"
        ],
        "explain": {
          "hu": "Új HTTP kéréseket elutasít, a futóknak viszont időt ad a tiszta befejezésre.",
          "en": "Refuses new traffic while allowing active requests to finish within the drain window.",
          "zh": "拒绝新流量，同时给予在途请求充裕时间优雅完成。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "k8s",
            "v": "zero-downtime rollout"
          }
        ],
        "out": [
          "Graceful shutdown hook registered"
        ],
        "explain": {
          "hu": "Nulla-leállásos Kubernetes frissítések alapfeltétele.",
          "en": "Essential for zero-downtime Kubernetes deployments.",
          "zh": "实现 Kubernetes 零停机发布的必备基础。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi a Spring Boot 3.4 alapértelmezett `server.shutdown` módja?",
        "en": "What is the default `server.shutdown` mode starting in Spring Boot 3.4?",
        "zh": "自 Spring Boot 3.4 起默认的 `server.shutdown` 模式是什么？"
      },
      "opts": [
        {
          "hu": "`graceful` (megvárja az aktív kérések befejezését a leállási időkereten belül)",
          "en": "`graceful` (drains in-flight requests cleanly within the shutdown timeout)",
          "zh": "`graceful`（在停机超时窗内优雅排空在途请求）"
        },
        {
          "hu": "`immediate` (azonnal megöli az aktív kéréseket)",
          "en": "`immediate`",
          "zh": "`immediate`"
        },
        {
          "hu": "`disabled`",
          "en": "`disabled`",
          "zh": "`disabled`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A Spring Boot 3.4 felhő-natív alapértelmezésként vezette be a `graceful` leállítást.",
        "en": "Spring Boot 3.4 switched the default to `graceful` for cloud-native reliability.",
        "zh": "Spring Boot 3.4 将云原生优雅停机设为开箱默认行为。"
      }
    }
  },
  {
    "id": "java-33",
    "num": 33,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Gördülő kontextusablak (`ArrayDeque`) Java-ban",
      "en": "Bounded Context Windows with `ArrayDeque`",
      "zh": "使用 `ArrayDeque` 构建有界滑动上下文窗口"
    },
    "summary": {
      "hu": "O(1) kétvégű puffer gyorsabb és memóriatakarékosabb a `LinkedList`-nél.",
      "en": "O(1) double-ended sliding buffer faster and more cache-friendly than `LinkedList`.",
      "zh": "比 `LinkedList` 更省内存、缓存更友好的 O(1) 双端滑动窗口。"
    },
    "agenticNote": {
      "hu": "Java-ban mindig `ArrayDeque`-t használj `LinkedList` helyett FIFO sorokhoz és korlátos ágens-előzményekhez!",
      "en": "Always pick `ArrayDeque` over `LinkedList` in Java for FIFO queues and bounded agent windows!",
      "zh": "在 Java 中实现队列或有界智能体历史窗口时一律用 `ArrayDeque` 替代 `LinkedList`！"
    },
    "code": "import java.util.ArrayDeque;\nimport java.util.List;\n\npublic class Main {\n    public static void main(String[] args) {\n        var win = new ArrayDeque<String>(3);\n        for (var step : List.of(\"plan\", \"read\", \"edit\", \"test\")) {\n            if (win.size() == 3) win.removeFirst();\n            win.addLast(step);\n        }\n        System.out.println(\"window=\" + win);\n    }\n}",
    "steps": [
      {
        "line": 5,
        "state": [
          {
            "k": "ArrayDeque",
            "v": "contiguous ring array"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `ArrayDeque` belső körkörös tömbje nulla `Node` objektumot allokál elemenként.",
          "en": "`ArrayDeque`'s circular array allocates zero per-element `Node` wrappers.",
          "zh": "`ArrayDeque` 底层采用环形数组，零节点对象包装开销。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "evict",
            "v": "O(1) removeFirst()"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A legrégebbi `plan` lépés O(1) időben kiesik az ablakból.",
          "en": "Oldest step `plan` evicts in O(1) time.",
          "zh": "最旧的 `plan` 步骤以 O(1) 移出窗口。"
        }
      },
      {
        "line": 10,
        "state": [
          {
            "k": "window",
            "v": "[read, edit, test]"
          }
        ],
        "out": [
          "window=[read, edit, test]"
        ],
        "explain": {
          "hu": "Állandó, kiszámítható memóriahasználat.",
          "en": "Flat, predictable memory usage.",
          "zh": "恒定可预测的内存曲线。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért jobb az `ArrayDeque` a `LinkedList`-nél sorok és gördülő ablakok esetén Java-ban?",
        "en": "Why is `ArrayDeque` preferred over `LinkedList` for queues and sliding windows in Java?",
        "zh": "为什么在 Java 中队列与滑动窗口场景 `ArrayDeque` 远胜 `LinkedList`？"
      },
      "opts": [
        {
          "hu": "Folytonos körkörös tömböt használ, jobb a CPU cache-kihasználása és nem allokál külön `Node` objektumokat",
          "en": "Uses a contiguous circular array with superior CPU cache locality and zero per-item `Node` allocations",
          "zh": "基于连续环形数组，缓存局部性极佳且无逐元素 `Node` 堆分配"
        },
        {
          "hu": "A `LinkedList` nem implementálja a `Queue`-t",
          "en": "`LinkedList` does not implement `Queue`",
          "zh": "`LinkedList` 未实现 `Queue`"
        },
        {
          "hu": "Az `ArrayDeque` engedi a `null`-t",
          "en": "`ArrayDeque` allows `null`",
          "zh": "`ArrayDeque` 允许 `null`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A Java Javadoc maga is az `ArrayDeque`-t ajánlja veremként és sorként egyaránt.",
        "en": "The official JDK Javadoc explicitly recommends `ArrayDeque` over both `Stack` and `LinkedList`.",
        "zh": "官方 JDK Javadoc 明确推荐用 `ArrayDeque` 全面替代 `Stack` 与 `LinkedList`。"
      }
    }
  },
  {
    "id": "java-34",
    "num": 34,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Gyorsítótárazás: Spring `@Cacheable` & Caffeine",
      "en": "Caching with Spring `@Cacheable` & Caffeine",
      "zh": "Spring `@Cacheable` 与 Caffeine 高性能缓存"
    },
    "summary": {
      "hu": "TTL + `maximumSize` korlátos memóriagyorstár és kulcs-alapú gyorsítótárazás.",
      "en": "Bounded TTL + `maximumSize` Caffeine caches to save LLM tokens and DB load.",
      "zh": "带过期时间与容量上限的 Caffeine 缓存，大幅降低模型与数据库开销。"
    },
    "agenticNote": {
      "hu": "Mindig adj meg `maximumSize` és `expireAfterWrite` korlátot minden Caffeine gyorsítótáron az OOM elkerülésére!",
      "en": "Always configure `maximumSize` and `expireAfterWrite` on Caffeine caches to prevent JVM OOM!",
      "zh": "务必为 Caffeine 缓存设置 `maximumSize` 与 `expireAfterWrite`，防止 JVM 内存溢出！"
    },
    "code": "public class Main {\n    public static void main(String[] args) {\n        String spec = \"maximumSize=500,expireAfterWrite=10m\";\n        System.out.println(\"Caffeine spec active: \" + spec);\n    }\n}",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "Caffeine",
            "v": "W-TinyLFU eviction policy"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Caffeine a JVM ökoszisztéma leggyorsabb, közel-optimális találati arányú memóriagyorstára.",
          "en": "Caffeine is the JVM's fastest in-memory cache with near-optimal W-TinyLFU hit rates.",
          "zh": "Caffeine 采用 W-TinyLFU 淘汰策略，是 JVM 生态命中率与速度最顶尖的本地缓存。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "Spring",
            "v": "sync = true prevents stampede!"
          }
        ],
        "out": [
          "Caffeine spec active: maximumSize=500,expireAfterWrite=10m"
        ],
        "explain": {
          "hu": "A `@Cacheable(value=\"summaries\", sync=true)` összefogja az egyidejű miss kéréseket (cache stampede védelem)!",
          "en": "`@Cacheable(value=\"summaries\", sync=true)` deduplicates concurrent cache misses automatically!",
          "zh": "`@Cacheable(..., sync = true)` 自动合并并发未命中请求，防范缓存击穿！"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "bounded",
            "v": "500 entries / 10m TTL"
          }
        ],
        "out": [
          "Caffeine spec active: maximumSize=500,expireAfterWrite=10m"
        ],
        "explain": {
          "hu": "Korlátozott heap használat nagy forgalom mellett is.",
          "en": "Strictly bounded heap usage even under traffic bursts.",
          "zh": "高流量洪峰下依然保持可控堆内存。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit ér el a `sync = true` paraméter a Spring `@Cacheable(value = \"ai\", sync = true)` annotáción?",
        "en": "What does `sync = true` do on Spring's `@Cacheable(value = \"ai\", sync = true)`?",
        "zh": "Spring 注解 `@Cacheable(value = \"ai\", sync = true)` 中的 `sync = true` 有何作用？"
      },
      "opts": [
        {
          "hu": "Cache-miss esetén csak 1 szál számolja ki a kulcs értékét, a többi megvárja (stampede védelem)",
          "en": "Ensures only 1 thread computes a missing key while concurrent callers wait (stampede protection)",
          "zh": "缓存未命中时仅允许 1 个线程回源计算，其余并发线程等待结果（防缓存击穿）"
        },
        {
          "hu": "Kikapcsolja a cache-t",
          "en": "Disables caching",
          "zh": "禁用缓存"
        },
        {
          "hu": "Lemezre menti az egész JVM-et",
          "en": "Dumps JVM heap to disk",
          "zh": "把整个堆转储到磁盘"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Különösen értékes drága Spring AI / LLM hívások gyorsítótárazásakor.",
        "en": "Prevents duplicate expensive Spring AI / LLM calls when hot keys expire.",
        "zh": "缓存昂贵的 Spring AI 大模型响应时尤为关键。"
      }
    }
  },
  {
    "id": "java-35",
    "num": 35,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Tesztelés: Testcontainers & `@WebMvcTest` szelet-tesztek",
      "en": "Slice Tests (`@WebMvcTest`) & Testcontainers",
      "zh": "分层切片测试 (`@WebMvcTest`) 与 Testcontainers"
    },
    "summary": {
      "hu": "Gyors HTTP szelet-tesztek és valódi Postgres/Redis konténerek CI-ben.",
      "en": "Fast `@WebMvcTest` web-layer tests and real disposable Testcontainers for integration.",
      "zh": "极速 `@WebMvcTest` Web 切片测试与真实一次性容器集成测试。"
    },
    "agenticNote": {
      "hu": "Szelet-tesztekkel (`@WebMvcTest`, `@JsonTest`) az ágens 1 mp alatt ellenőrzi a kontrollereket és JSON szerződéseket!",
      "en": "Slice tests (`@WebMvcTest`, `@JsonTest`) let agents verify controllers and JSON schemas in ~1 second!",
      "zh": "切片测试让智能体在约 1 秒内验证控制器与 JSON 契约，无需拉起整套上下文！"
    },
    "code": "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Test pyramid: Unit (50ms) -> @WebMvcTest (1s) -> @Testcontainers (5s)\");\n    }\n}",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "pyramid",
            "v": "Unit -> Slice -> Integration"
          }
        ],
        "out": [
          "Test pyramid: Unit (50ms) -> @WebMvcTest (1s) -> @Testcontainers (5s)"
        ],
        "explain": {
          "hu": "A legtöbb teszt legyen gyors konstruktor-injektált JUnit 5 unit teszt.",
          "en": "Keep most tests fast plain JUnit 5 unit tests via constructor injection.",
          "zh": "主力测试采用极速纯 JUnit 5 构造注入单测。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "@JsonTest",
            "v": "verifies Optional & strict fields"
          }
        ],
        "out": [
          "Test pyramid: Unit (50ms) -> @WebMvcTest (1s) -> @Testcontainers (5s)"
        ],
        "explain": {
          "hu": "A `@JsonTest` villámgyorsan ellenőrzi a Jackson szerializációt.",
          "en": "`@JsonTest` verifies Jackson record serialization without booting Tomcat.",
          "zh": "`@JsonTest` 无需启动 Tomcat 即可验证 Jackson 序列化契约。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "Testcontainers",
            "v": "real Postgres/pgvector in CI"
          }
        ],
        "out": [
          "Test pyramid: Unit (50ms) -> @WebMvcTest (1s) -> @Testcontainers (5s)"
        ],
        "explain": {
          "hu": "Spring Boot 3.4 `@ServiceConnection` 1 annotációval beköti a Testcontainers pgvector DB-t!",
          "en": "Spring Boot 3.4 `@ServiceConnection` wires Testcontainers `pgvector` in 1 annotation!",
          "zh": "Spring Boot 3.4 的 `@ServiceConnection` 单注解自动衔接 Testcontainers `pgvector`！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért gyorsabb a `@WebMvcTest(AgentController.class)` a teljes `@SpringBootTest`-nél?",
        "en": "Why is `@WebMvcTest(AgentController.class)` much faster than `@SpringBootTest`?",
        "zh": "为什么 `@WebMvcTest(AgentController.class)` 比完整 `@SpringBootTest` 快得多？"
      },
      "opts": [
        {
          "hu": "Csak a web-réteg és a kijelölt kontroller bean-jeit tölti be, nem indítja el az egész DB/AI alkalmazáskontextust",
          "en": "Loads only MVC infrastructure and the target controller instead of booting the entire app context",
          "zh": "仅加载 MVC 层与目标控制器，无需初始化数据库与全部业务 Bean"
        },
        {
          "hu": "Kihagyja a JUnit assert-eket",
          "en": "Skips JUnit assertions",
          "zh": "跳过断言"
        },
        {
          "hu": "Nem fordítja le a Java kódot",
          "en": "Skips compilation",
          "zh": "跳过编译"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Gyors visszacsatolási hurok fejlesztőknek és önjavító ágenseknek egyaránt.",
        "en": "Fast slice tests accelerate both developer TDD and self-healing coding agents.",
        "zh": "快速切片测试同时大幅加速人工 TDD 与自愈智能体迭代。"
      }
    }
  },
  {
    "id": "java-36",
    "num": 36,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Exponenciális retry + `ThreadLocalRandom` jitter",
      "en": "Exponential Backoff & `ThreadLocalRandom` Jitter",
      "zh": "指数退避与 `ThreadLocalRandom` 随机抖动"
    },
    "summary": {
      "hu": "Szálbiztos, versengésmentes jitter és interrupt-tudatos várakozás Java 23-ban.",
      "en": "Contention-free `ThreadLocalRandom` jitter and interruption-safe retry delays.",
      "zh": "无锁竞争的 `ThreadLocalRandom` 抖动与响应中断的退避重试。"
    },
    "agenticNote": {
      "hu": "Ha `InterruptedException`-t kapsz el, MINDIG állítsd vissza az interrupt flaget: `Thread.currentThread().interrupt()`!",
      "en": "When catching `InterruptedException`, ALWAYS restore the flag via `Thread.currentThread().interrupt()`!",
      "zh": "捕获 `InterruptedException` 时务必调用 `Thread.currentThread().interrupt()` 恢复中断标志！"
    },
    "code": "import java.util.concurrent.ThreadLocalRandom;\n\npublic class Main {\n    static long backoffMs(int attempt) {\n        long cap = Math.min(8000L, 500L << Math.min(attempt, 6));\n        return cap + ThreadLocalRandom.current().nextLong(250);\n    }\n    public static void main(String[] args) {\n        for (int i = 0; i < 3; i++) System.out.println(\"attempt \" + i + \": \" + backoffMs(i) + \"ms\");\n    }\n}",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "shift guard",
            "v": "Math.min(attempt, 6)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `Math.min(attempt, 6)` megakadályozza a biteltolás túlcsordulását nagy `attempt` számnál.",
          "en": "Clamping `attempt` prevents bit-shift wraparound on high retry counts.",
          "zh": "先限制 `attempt` 上限防止位移溢出回绕。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "jitter",
            "v": "ThreadLocalRandom (lock-free)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `ThreadLocalRandom.current()` szálankénti állapotot használ, így nulla lock-versengés van.",
          "en": "`ThreadLocalRandom.current()` has zero lock contention across virtual/platform threads.",
          "zh": "`ThreadLocalRandom.current()` 线程局部无锁竞争，性能极佳。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "curve",
            "v": "~500ms -> ~1000ms -> ~2000ms"
          }
        ],
        "out": [
          "attempt 0: 604ms",
          "attempt 1: 1189ms",
          "attempt 2: 2077ms"
        ],
        "explain": {
          "hu": "Spring ökoszisztémában a Resilience4j / Spring Retry ugyanezt a görbét biztosítja deklaratívan.",
          "en": "Resilience4j and Spring Retry apply this exact pattern declaratively in production.",
          "zh": "生产中 Resilience4j 与 Spring Retry 正是以声明式方式提供同款能力。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit KELL tenned Java-ban, ha elkapsz egy `InterruptedException`-t és nem dobod tovább?",
        "en": "What MUST you do in Java when catching `InterruptedException` without rethrowing it?",
        "zh": "在 Java 中捕获 `InterruptedException` 且不继续上抛时必须做什么？"
      },
      "opts": [
        {
          "hu": "Visszaállítani a megszakítási jelzőt: `Thread.currentThread().interrupt();`",
          "en": "Restore the interrupt flag via `Thread.currentThread().interrupt();`",
          "zh": "调用 `Thread.currentThread().interrupt();` 恢复中断状态标志"
        },
        {
          "hu": "Üres `catch` blokkban elnyelni",
          "en": "Swallow it in an empty catch block",
          "zh": "在空 catch 块中直接吞掉"
        },
        {
          "hu": "Meghívni a `System.gc()`-t",
          "en": "Call `System.gc()`",
          "zh": "调用 `System.gc()`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Enélkül a felettes kódrétegek és a Spring shutdown sose tudnák meg, hogy a szál megszakítást kapott!",
        "en": "Swallowing interruption breaks cooperative cancellation and graceful shutdown!",
        "zh": "吞掉中断标志会破坏协作式取消与优雅停机机制！"
      }
    }
  },
  {
    "id": "java-37",
    "num": 37,
    "track": "llm",
    "tier": "free",
    "title": {
      "hu": "Spring AI `ChatClient` Fluent API",
      "en": "Spring AI `ChatClient` Fluent API",
      "zh": "Spring AI `ChatClient` 流式调用接口"
    },
    "summary": {
      "hu": "Szolgáltató-független Java LLM hívás: OpenAI, Anthropic, Gemini és Ollama egyetlen API-val.",
      "en": "Provider-agnostic LLM calls across OpenAI, Anthropic, Gemini, and Ollama via `ChatClient`.",
      "zh": "一套标准 `ChatClient` 接口无缝对接 OpenAI、Claude、Gemini 与本地 Ollama。"
    },
    "agenticNote": {
      "hu": "A Spring AI `ChatClient` Advisor-lánca (mint a HTTP szűrők) 1 sorban ad memóriát, RAG-ot és naplózást!",
      "en": "Spring AI `Advisor` chains plug memory, RAG, and audit logging into `ChatClient` cleanly!",
      "zh": "Spring AI 的 `Advisor` 拦截链可一行插拔记忆、RAG 检索与审计日志！"
    },
    "code": "record ChatPrompt(String model, int maxTokens, String system, String user) {}\n\npublic class Main {\n    public static void main(String[] args) {\n        // In Spring AI: chatClient.prompt().system(...).user(...).call().content();\n        var p = new ChatPrompt(\"claude-sonnet-4\", 512, \"Strict Java 23 reviewer\", \"Audit Main.java\");\n        System.out.println(\"Spring AI ChatClient -> \" + p.model() + \" (budget=\" + p.maxTokens() + \")\");\n    }\n}",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "Spring AI",
            "v": "chatClient.prompt()..."
          }
        ],
        "out": [],
        "explain": {
          "hu": "A fluent `ChatClient` pontosan a Spring `RestClient` ergonomikus stílusát követi.",
          "en": "`ChatClient` mirrors Spring's fluent `RestClient` ergonomics.",
          "zh": "`ChatClient` 延续了 Spring `RestClient` 的优雅流式风格。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "separation",
            "v": "system vs user role"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `.system(...)` és `.user(...)` szétválasztja a megbízható utasításokat a külső adatoktól.",
          "en": "Separate `.system()` and `.user()` calls maintain clean prompt boundaries.",
          "zh": "分离 `.system()` 与 `.user()` 守住系统指令边界。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "budget",
            "v": "512 output tokens"
          }
        ],
        "out": [
          "Spring AI ChatClient -> claude-sonnet-4 (budget=512)"
        ],
        "explain": {
          "hu": "Auto-konfigurálható pusztán `application.yml` kulcsokkal!",
          "en": "Swaps cloud or local Ollama models purely via `application.yml`!",
          "zh": "仅改 `application.yml` 即可在云端与本地 Ollama 间零代码切换！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi a Spring AI `Advisor` mechanizmus szerepe a `ChatClient`-ben?",
        "en": "What is the role of Spring AI `Advisor`s on `ChatClient`?",
        "zh": "Spring AI `ChatClient` 中的 `Advisor` 机制起什么作用？"
      },
      "opts": [
        {
          "hu": "Újrafelhasználható interceptorként fűz hozzá memóriát, RAG kontextust, guardraileket és naplózást minden LLM híváshoz",
          "en": "Composable interceptors that weave chat memory, RAG retrieval, guardrails, and logging around LLM calls",
          "zh": "可组合拦截器，为每次模型调用透明编织记忆、RAG、安全护栏与日志"
        },
        {
          "hu": "Kiváltja a Maven-t",
          "en": "Replaces Maven",
          "zh": "替代 Maven"
        },
        {
          "hu": "SQL táblákat töröl",
          "en": "Drops SQL tables",
          "zh": "删除数据表"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Az `Advisor` pontosan ugyanaz a tiszta interceptor minta, mint a Spring Web `Filter` / AOP!",
        "en": "`Advisor` brings Spring's proven interceptor architecture straight to generative AI!",
        "zh": "`Advisor` 将 Spring 经典的拦截器架构无缝带入生成式 AI！"
      }
    }
  },
  {
    "id": "java-38",
    "num": 38,
    "track": "llm",
    "tier": "free",
    "title": {
      "hu": "Spring AI Strukturált kimenet (`.entity(Record.class)`) & `@Tool`",
      "en": "Spring AI Structured Output (`.entity()`) & `@Tool`",
      "zh": "Spring AI 结构化输出（`.entity()`）与 `@Tool`"
    },
    "summary": {
      "hu": "LLM válasz közvetlen konverziója Java `record`-ba és típusos `@Tool` metódusok.",
      "en": "Convert LLM output directly into a Java `record` via `.entity()` and expose `@Tool` methods.",
      "zh": "通过 `.entity()` 将模型输出直接转为 Java `record`，并用 `@Tool` 暴露工具方法。"
    },
    "agenticNote": {
      "hu": "A `.call().entity(AuditReport.class)` automatikusan csatolja a JSON Schema formátum-utasítást és Jacksonnal validált rekordot ad vissza!",
      "en": "`.call().entity(AuditReport.class)` injects JSON Schema format instructions and returns a typed Java record!",
      "zh": "`.call().entity(AuditReport.class)` 自动注入 JSON Schema 约束并返回强类型 Java 记录！"
    },
    "code": "record AuditReport(String file, String severity, String fix) {\n    AuditReport {\n        if (!severity.equals(\"low\") && !severity.equals(\"high\"))\n            throw new IllegalArgumentException(\"invalid severity\");\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        // Spring AI: AuditReport r = chatClient.prompt().user(...).call().entity(AuditReport.class);\n        var r = new AuditReport(\"Weather.java\", \"high\", \"Filter Optional.empty() first\");\n        System.out.println(r.severity() + \" -> \" + r.fix());\n    }\n}",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "StructuredOutput",
            "v": "BeanOutputConverter -> Java record"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A kompakt konstruktor garantálja, hogy a deszerializált LLM válasz domén-szinten is érvényes!",
          "en": "The compact constructor guarantees domain invariants right on Jackson deserialization!",
          "zh": "紧凑构造函数在反序列化瞬间即守住领域合法性不变量！"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "@Tool",
            "v": "declarative tool registration"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Spring AI `@Tool(description = \"...\")` annotáció bármely Spring bean metódust LLM-eszközzé tesz.",
          "en": "Spring AI `@Tool(description = \"...\")` exposes any Spring bean method to the LLM cleanly.",
          "zh": "`@Tool(description = \"...\")` 一键将任意 Spring Bean 方法注册为模型工具。"
        }
      },
      {
        "line": 11,
        "state": [
          {
            "k": "out",
            "v": "high -> Filter Optional.empty() first"
          }
        ],
        "out": [
          "high -> Filter Optional.empty() first"
        ],
        "explain": {
          "hu": "Végponttól végpontig típusbiztos Java AI adatfolyam.",
          "en": "End-to-end strongly typed Java AI pipeline.",
          "zh": "端到端强类型 Java AI 数据管道。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit csinál a Spring AI `.call().entity(WeatherSummary.class)` metódusa?",
        "en": "What does Spring AI's `.call().entity(WeatherSummary.class)` do?",
        "zh": "Spring AI 的 `.call().entity(WeatherSummary.class)` 方法做什么？"
      },
      "opts": [
        {
          "hu": "JSON Schema kimeneti formátumot ad a promptnak és típusos `WeatherSummary` Java objektummá (record) konvertálja a választ",
          "en": "Instructs the LLM with a JSON Schema and deserializes the response into a typed `WeatherSummary` object",
          "zh": "向模型注入 JSON Schema 约束并将响应反序列化为强类型 `WeatherSummary` 对象"
        },
        {
          "hu": "JPA adatbázis-táblát hoz létre",
          "en": "Creates a JPA database table",
          "zh": "创建 JPA 数据库表"
        },
        {
          "hu": "Törli a válasz szövegét",
          "en": "Deletes the response text",
          "zh": "清空响应文本"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `BeanOutputConverter` híd a valószínűségi LLM kimenet és a szigorú Java típusrendszer között.",
        "en": "`BeanOutputConverter` bridges probabilistic LLM output into strict Java types.",
        "zh": "`BeanOutputConverter` 将概率型大模型输出无缝桥接进严谨的 Java 类型系统。"
      }
    }
  },
  {
    "id": "java-39",
    "num": 39,
    "track": "llm",
    "tier": "free",
    "title": {
      "hu": "Valós idejű LLM streaming: `SseEmitter` & Spring AI `.stream()`",
      "en": "Real-Time LLM Streaming (`SseEmitter` & `.stream()`)",
      "zh": "实时大模型流式推送（`SseEmitter` 与 `.stream()`）"
    },
    "summary": {
      "hu": "Token-szintű SSE közvetítés virtuális szálakon alacsony késleltetéssel.",
      "en": "Token-by-token SSE streaming over Virtual Threads with instant client-abort cleanup.",
      "zh": "基于虚拟线程的逐 Token SSE 实时推送与客户端断连清理。"
    },
    "agenticNote": {
      "hu": "Mindig regisztrálj `emitter.onTimeout(...)` és `emitter.onError(...)` kezelőt, hogy megszakadt böngészőnél azonnal leálljon a streaming!",
      "en": "Register `emitter.onTimeout(...)` and `onCompletion(...)` so client disconnects stop upstream generation!",
      "zh": "务必注册 `onTimeout` 与 `onCompletion` 回调，客户端断开时立刻停止上游流式生成！"
    },
    "code": "import java.util.List;\n\npublic class Main {\n    static String sseFrame(String event, String data) {\n        return \"event: \" + event + \"\\ndata: \" + data + \"\\n\\n\";\n    }\n    public static void main(String[] args) {\n        for (var tok : List.of(\"Java 23 \", \"streams \", \"fast!\")) {\n            System.out.print(sseFrame(\"token\", tok).lines().findFirst().orElse(\"\") + \" | \" + tok + \"\\n\");\n        }\n    }\n}",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "SSE",
            "v": "event + data + double newline"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Spring MVC `SseEmitter` (vagy WebFlux `Flux<String>`) automatikusan formázza az SSE kereteket.",
          "en": "Spring MVC `SseEmitter` (or `Flux<ServerSentEvent>`) streams token deltas cleanly.",
          "zh": "Spring MVC `SseEmitter` 或 `Flux` 自动按 SSE 规范逐帧推送增量。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "TTFT",
            "v": "low time-to-first-token"
          }
        ],
        "out": [
          "event: token | Java 23 ",
          "event: token | streams ",
          "event: token | fast!"
        ],
        "explain": {
          "hu": "A felhasználó azonnal látja az első tokent, nem vár 10 másodpercet üres képernyőre.",
          "en": "Users see the first token immediately instead of staring at a blank screen.",
          "zh": "首字延迟极低，彻底告别漫长白屏等待。"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "Spring AI",
            "v": "chatClient.prompt().stream().content()"
          }
        ],
        "out": [
          "event: token | Java 23 ",
          "event: token | streams ",
          "event: token | fast!"
        ],
        "explain": {
          "hu": "Egyetlen `.stream()` hívás átkapcsol streaming módra Spring AI-ban.",
          "en": "Switching `.call()` to `.stream()` enables streaming across every Spring AI provider.",
          "zh": "Spring AI 中仅需将 `.call()` 改为 `.stream()` 即可全厂商切换流式输出。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Hogyan kapcsolsz át szinkron válaszról token-streamingre Spring AI `ChatClient`-ben?",
        "en": "How do you switch from blocking completion to token streaming in Spring AI `ChatClient`?",
        "zh": "在 Spring AI `ChatClient` 中如何从同步完成切换为流式输出？"
      },
      "opts": [
        {
          "hu": "`.call().content()` helyett `.stream().content()` hívással",
          "en": "Replace `.call().content()` with `.stream().content()`",
          "zh": "将 `.call().content()` 替换为 `.stream().content()`"
        },
        {
          "hu": "Át kell írni az egész `pom.xml`-t",
          "en": "Rewrite the entire `pom.xml`",
          "zh": "重写整个 `pom.xml`"
        },
        {
          "hu": "Csak XML-lel működik",
          "en": "XML only",
          "zh": "仅支持 XML"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `.stream().content()` `Flux<String>` folyamot ad, amely közvetlenül kiadható `text/event-stream`-ként.",
        "en": "`.stream().content()` emits a `Flux<String>` ready for SSE delivery.",
        "zh": "`.stream().content()` 返回 `Flux<String>`，可直接作为 SSE 响应流推送。"
      }
    }
  },
  {
    "id": "java-40",
    "num": 40,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Időjárás 1: Állomáslisták (`List.of` & `subList`)",
      "en": "Weather 1: Immutable Station Lists & Slices",
      "zh": "气象实战 1：不可变站点列表与子视图"
    },
    "summary": {
      "hu": "A Weather Report záróprojekt indítása megváltoztathatatlan Java listákkal.",
      "en": "Starting the Weather Report capstone with immutable Java station lists.",
      "zh": "用不可变 Java 站点列表开启气象报告综合实战。"
    },
    "agenticNote": {
      "hu": "A `List.copyOf(...)` garantálja, hogy külső hívók ne módosíthassák a belső szenzorlistát futás közben!",
      "en": "`List.copyOf(...)` protects internal station rosters against external mutation!",
      "zh": "`List.copyOf(...)` 保护内部站点清单不被外部调用方篡改！"
    },
    "code": "import java.util.List;\n\npublic class Main {\n    public static void main(String[] args) {\n        var stations = List.of(\"Hill\", \"Park\", \"Lake\");\n        var firstTwo = stations.subList(0, 2);\n        System.out.println(\"all=\" + stations.size() + \" subset=\" + firstTwo);\n    }\n}",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "stations",
            "v": "[Hill, Park, Lake]"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Megváltoztathatatlan, `null`-mentes kiinduló lista.",
          "en": "Immutable, null-free station roster.",
          "zh": "不可变、无 `null` 的站点清单。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "subList",
            "v": "O(1) view [Hill, Park]"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `subList(0, 2)` másolás nélküli nézetet ad az első két állomásra.",
          "en": "`subList(0, 2)` creates a zero-copy view of the first two stations.",
          "zh": "`subList(0, 2)` 零拷贝切出前两个站点视图。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "out",
            "v": "all=3 subset=[Hill, Park]"
          }
        ],
        "out": [
          "all=3 subset=[Hill, Park]"
        ],
        "explain": {
          "hu": "Készen áll a `Station` record modellezése.",
          "en": "Ready to model typed `Station` records.",
          "zh": "准备就绪，下一步建模站点记录。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Milyen garanciát ad a `List.copyOf(input)` egy Java `record` kompakt konstruktorában?",
        "en": "What guarantee does `List.copyOf(input)` provide inside a Java `record` compact constructor?",
        "zh": "在 Java `record` 紧凑构造函数中调用 `List.copyOf(input)` 提供什么保证？"
      },
      "opts": [
        {
          "hu": "Védőmásolatot készít (ha már immutable, 0 másolattal!), így a hívó később nem tudja megváltoztatni a `record` belsejét",
          "en": "Defensively copies into an unmodifiable list (zero-copy if already immutable!) so callers can't mutate the record",
          "zh": "做不可变防御性拷贝（若已不可变则零拷贝），防止调用方后续篡改记录内部列表"
        },
        {
          "hu": "Rendezi a listát",
          "en": "Sorts the list",
          "zh": "自动排序列表"
        },
        {
          "hu": "Törli az üres stringeket",
          "en": "Removes empty strings",
          "zh": "删除空字符串"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `record` csak sekélyen (shallow) immutable — a `List.copyOf` teszi valóban mélyen megváltoztathatatlanná!",
        "en": "Records are shallowly immutable; `List.copyOf` ensures deep immutability for collection fields!",
        "zh": "记录类默认浅不可变，搭配 `List.copyOf` 可让集合字段真正深不可变！"
      }
    }
  },
  {
    "id": "java-41",
    "num": 41,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Időjárás 2: `Reading` record és tiszta bejárás",
      "en": "Weather 2: `Reading` Record & Clean Iteration",
      "zh": "气象实战 2：`Reading` 记录类与遍历"
    },
    "summary": {
      "hu": "Típusos szenzorrekordok és tömör `for (var r : batch)` ciklus.",
      "en": "Strongly typed station readings traversed cleanly with `record` accessors.",
      "zh": "强类型气象记录与简洁的增强 `for` 遍历。"
    },
    "agenticNote": {
      "hu": "A `r.name()` és `r.temp()` accessorok `get` előtag nélkül sokkal tisztábbá teszik a Stream referenciákat (`Reading::temp`)!",
      "en": "Prefix-free record accessors make method references like `Reading::temp` crisp and concise!",
      "zh": "无 `get` 前缀的记录访问器让 `Reading::temp` 方法引用格外精炼！"
    },
    "code": "import java.util.List;\n\nrecord Reading(String name, int temp) {}\n\npublic class Main {\n    public static void main(String[] args) {\n        var batch = List.of(new Reading(\"Hill\", -7), new Reading(\"Park\", -2));\n        for (var r : batch) System.out.println(r.name() + \" -> \" + r.temp() + \"C\");\n    }\n}",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "Reading",
            "v": "record(name, temp)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Kompakt, érték-egyenlőségű Java rekord.",
          "en": "Concise value-semantic Java record.",
          "zh": "简洁的值语义 Java 记录类。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "iter 1",
            "v": "Hill -> -7C"
          }
        ],
        "out": [
          "Hill -> -7C"
        ],
        "explain": {
          "hu": "Olvasható, mellékhatásmentes kiírás.",
          "en": "Readable, type-safe iteration.",
          "zh": "类型安全且直观的遍历。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "iter 2",
            "v": "Park -> -2C"
          }
        ],
        "out": [
          "Hill -> -7C",
          "Park -> -2C"
        ],
        "explain": {
          "hu": "Mindkét aktív állomás kiírásra került.",
          "en": "Both active sub-zero readings print cleanly.",
          "zh": "两条零下读数完整打印。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Hogyan hívod le a `name` mezőt egy `record Reading(String name, int temp)` példányból Java-ban?",
        "en": "How do you access the `name` field on `record Reading(String name, int temp)` in Java?",
        "zh": "在 Java 中如何读取 `record Reading(String name, int temp)` 的 `name` 字段？"
      },
      "opts": [
        {
          "hu": "`r.name()` (`get` előtag nélkül)",
          "en": "`r.name()` (without a `get` prefix)",
          "zh": "`r.name()`（无需 `get` 前缀）"
        },
        {
          "hu": "`r.getName()`",
          "en": "`r.getName()`",
          "zh": "`r.getName()`"
        },
        {
          "hu": "`r[0]`",
          "en": "`r[0]`",
          "zh": "`r[0]`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A Java rekordok a mező nevével megegyező accessor metódust generálnak.",
        "en": "Java records name accessors identically to their component names.",
        "zh": "Java 记录类生成的访问器与字段同名。"
      }
    }
  },
  {
    "id": "java-42",
    "num": 42,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Időjárás 3: `Optional.empty()` vs `Optional.of(0)`",
      "en": "Weather 3: `Optional.empty()` vs `Optional.of(0)`",
      "zh": "气象实战 3：`Optional.empty()` 对比 `Optional.of(0)`"
    },
    "summary": {
      "hu": "Miért tilos az `.orElse(0)` rangsorolás előtt, és hogyan őrzi meg az `Optional` a `0°C`-t.",
      "en": "Why `.orElse(0)` breaks cold-snap weather reports and how `Optional` preserves `0°C`.",
      "zh": "为何排名之前切勿写 `.orElse(0)`，以及如何用 `Optional` 准确保留 `0°C`。"
    },
    "agenticNote": {
      "hu": "Az `.isPresent()` / `.map(...)` egyértelműen megkülönbözteti `Optional.of(0)`-t és `Optional.empty()`-t — 0 `NullPointerException`!",
      "en": "`.isPresent()` / `.map(...)` keeps `Optional.of(0)` cleanly distinct from `Optional.empty()`!",
      "zh": "`.isPresent()` 与 `.map(...)` 将 `Optional.of(0)` 与 `Optional.empty()` 彻底分离！"
    },
    "code": "import java.util.Optional;\n\npublic class Main {\n    static String format(String name, Optional<Integer> temp) {\n        return temp.map(t -> name + \": \" + t + \"C\").orElse(name + \": OFFLINE\");\n    }\n    public static void main(String[] args) {\n        System.out.println(format(\"Hill\", Optional.of(0)));\n        System.out.println(format(\"Lake\", Optional.empty()));\n    }\n}",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "map/orElse",
            "v": "functional null-free branch"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `temp.map(...)` csak jelenlévő értéken fut, így `0°C` esetén `Hill: 0C` lesz!",
          "en": "`temp.map(...)` executes for `Optional.of(0)`, yielding `Hill: 0C`!",
          "zh": "`temp.map(...)` 仅在有值时运行，`Optional.of(0)` 精准产出 `Hill: 0C`！"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "Hill",
            "v": "Optional[0] -> online"
          }
        ],
        "out": [
          "Hill: 0C"
        ],
        "explain": {
          "hu": "A `0°C` teljes értékű mérésként jelenik meg.",
          "en": "`0°C` displays accurately as an active reading.",
          "zh": "`0°C` 作为有效读数准确输出。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "Lake",
            "v": "Optional.empty() -> OFFLINE"
          }
        ],
        "out": [
          "Hill: 0C",
          "Lake: OFFLINE"
        ],
        "explain": {
          "hu": "A hiányzó adat egyértelműen `OFFLINE` státuszt kap.",
          "en": "Offline Lake cleanly reports `OFFLINE`.",
          "zh": "离线湖畔站清晰标记为 `OFFLINE`。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi az eredménye `Optional.of(0).isPresent()` hívásnak Java-ban?",
        "en": "What does `Optional.of(0).isPresent()` return in Java?",
        "zh": "Java 中 `Optional.of(0).isPresent()` 返回什么？"
      },
      "opts": [
        {
          "hu": "`true` — a `0` valós, jelen lévő érték, nem `Optional.empty()`!",
          "en": "`true`—`0` is a real present value, not `Optional.empty()`!",
          "zh": "`true`——`0` 是真实存在的数值，不是 `Optional.empty()`！"
        },
        {
          "hu": "`false`",
          "en": "`false`",
          "zh": "`false`"
        },
        {
          "hu": "`NullPointerException`",
          "en": "`NullPointerException`",
          "zh": "`NullPointerException`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Az `Optional` kizárólag a jelenlétet modellezi, sosem keveri össze a `0`-t a hiánnyal.",
        "en": "`Optional` strictly models presence vs absence, never confusing `0` with missing.",
        "zh": "`Optional` 严格表达有无，绝不混淆 `0` 与缺失。"
      }
    }
  },
  {
    "id": "java-43",
    "num": 43,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Időjárás 4: `Station` rekord doménmetódusokkal",
      "en": "Weather 4: `Station` Record Domain Methods",
      "zh": "气象实战 4：`Station` 记录类领域方法"
    },
    "summary": {
      "hu": "A `boolean isOnline()` segédmetódus közvetlenül a Java `record`-on.",
      "en": "Encapsulate `boolean isOnline()` directly on the `Station` record.",
      "zh": "在 `Station` 记录类中直接封装 `isOnline()` 领域方法。"
    },
    "agenticNote": {
      "hu": "A `Station::isOnline` metódus-referencia olvashatóvá és önmagát dokumentálóvá teszi a Stream szűrőket!",
      "en": "The `Station::isOnline` method reference makes Stream pipelines read like plain prose!",
      "zh": "`Station::isOnline` 方法引用让 Stream 过滤管道如自然语言般清晰！"
    },
    "code": "import java.util.Optional;\n\nrecord Station(String name, Optional<Integer> temp) {\n    boolean isOnline() { return temp.isPresent(); }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        var s = new Station(\"Park\", Optional.of(0));\n        System.out.println(s.name() + \" online=\" + s.isOnline());\n    }\n}",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "method",
            "v": "Station::isOnline"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Egyetlen igazságforrás: egy állomás pontosan akkor online, ha `temp.isPresent()`.",
          "en": "Single source of truth: a station is online iff `temp.isPresent()`.",
          "zh": "单一事实来源：仅当 `temp.isPresent()` 时站点在线。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "s",
            "v": "Park (Optional[0])"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A 0°C-os Park állomás online.",
          "en": "Park at `0°C` is online.",
          "zh": "0°C 公园站处于在线状态。"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "out",
            "v": "Park online=true"
          }
        ],
        "out": [
          "Park online=true"
        ],
        "explain": {
          "hu": "Tiszta, tesztelhető doménmodell.",
          "en": "Clean, testable domain model.",
          "zh": "简洁可测的领域模型。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Lehetnek-e saját példánymetódusai (pl. `isOnline()`) egy Java `record`-nak?",
        "en": "Can a Java `record` declare its own instance methods such as `isOnline()`?",
        "zh": "Java `record` 可以声明自定义实例方法（如 `isOnline()`）吗？"
      },
      "opts": [
        {
          "hu": "Igen! A `record` teljes jogú osztály, amely metódusokat és interfészeket is implementálhat",
          "en": "Yes! Records are full classes that can define methods and implement interfaces",
          "zh": "可以！记录类是完整类，可定义实例方法并实现接口"
        },
        {
          "hu": "Nem, csak mezői lehetnek",
          "en": "No, only fields are allowed",
          "zh": "不行，只能有字段"
        },
        {
          "hu": "Csak statikus metódusai lehetnek",
          "en": "Only static methods",
          "zh": "只能有静态方法"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Doménmetódusok `record`-okon = gazdag, immutable objektumorientált tervezés.",
        "en": "Domain methods on immutable records combine OOP richness with functional safety.",
        "zh": "不可变记录类结合领域方法，兼得面向对象表达力与函数式安全。"
      }
    }
  },
  {
    "id": "java-44",
    "num": 44,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Időjárás 5: Rendezés `Comparator` lánccal és döntetlenekkel",
      "en": "Weather 5: Stream Ranking & Tie-Breaking",
      "zh": "气象实战 5：Stream 排名与确定性平局规则"
    },
    "summary": {
      "hu": "Hőmérséklet csökkenő, majd állomásnév növekvő sorrend determinisztikusan.",
      "en": "Descending temperature order with alphabetical name tie-breaking.",
      "zh": "按温度降序、站点名升序的确定性多级排序。"
    },
    "agenticNote": {
      "hu": "A `Comparator.comparingInt(...).reversed().thenComparing(Station::name)` biztosítja a 100%-os determinizmust JUnit 5 tesztekben.",
      "en": "`Comparator.comparingInt(...).reversed().thenComparing(...)` guarantees reproducible JUnit 5 assertions.",
      "zh": "多级比较器链确保 JUnit 5 断言 100% 可复现。"
    },
    "code": "import java.util.Comparator;\nimport java.util.List;\n\nrecord Active(String name, int temp) {}\n\npublic class Main {\n    public static void main(String[] args) {\n        var list = List.of(new Active(\"Park\", 18), new Active(\"Hill\", 18), new Active(\"Lake\", 12));\n        var best = list.stream()\n                .sorted(Comparator.comparingInt(Active::temp).reversed().thenComparing(Active::name))\n                .findFirst();\n        System.out.println(\"Warmest: \" + best.orElseThrow());\n    }\n}",
    "steps": [
      {
        "line": 9,
        "state": [
          {
            "k": "tie",
            "v": "Hill=18 beats Park=18 alphabetically"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Döntetlennél a `thenComparing(Active::name)` ábécérendben választja ki `Hill`-t.",
          "en": "`thenComparing(Active::name)` breaks the 18°C tie deterministically in favor of `Hill`.",
          "zh": "18°C 平局时按名称升序确定性选出 `Hill`。"
        }
      },
      {
        "line": 10,
        "state": [
          {
            "k": "findFirst",
            "v": "returns Optional<Active>"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `.findFirst()` típusosan `Optional`-t ad vissza — üres listánál sose dob `IndexOutOfBoundsException`-t!",
          "en": "`.findFirst()` returns `Optional`, avoiding `IndexOutOfBoundsException` on empty streams!",
          "zh": "`.findFirst()` 返回 `Optional`，空流永不报越界异常！"
        }
      },
      {
        "line": 11,
        "state": [
          {
            "k": "winner",
            "v": "Hill (18C)"
          }
        ],
        "out": [
          "Warmest: Active[name=Hill, temp=18]"
        ],
        "explain": {
          "hu": "Készen áll a teljes Weather Report Capstone!",
          "en": "Ready to assemble the complete Weather Report Capstone!",
          "zh": "准备就绪，进入第 45 课完整气象报告综合实战！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik visszatérési típust adja a `stream.findFirst()` Java-ban?",
        "en": "What return type does `stream.findFirst()` produce in Java?",
        "zh": "Java 中 `stream.findFirst()` 的返回类型是什么？"
      },
      "opts": [
        {
          "hu": "`Optional<T>` (üres streamnél `Optional.empty()`)",
          "en": "`Optional<T>` (`Optional.empty()` if the stream has no elements)",
          "zh": "`Optional<T>`（空流时返回 `Optional.empty()`）"
        },
        {
          "hu": "Nyers `T` (`null` üresnél)",
          "en": "Raw `T` (`null` if empty)",
          "zh": "裸 `T`（空时返回 `null`）"
        },
        {
          "hu": "`List<T>`",
          "en": "`List<T>`",
          "zh": "`List<T>`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A Streams API végponttól végpontig `Optional`-lal védi a hívót a `NullPointerException`-től.",
        "en": "The Streams API uses `Optional` end-to-end to keep callers safe from `NullPointerException`.",
        "zh": "Streams API 全程以 `Optional` 护航，远离空指针异常。"
      }
    }
  },
  {
    "id": "java-45",
    "num": 45,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Időjárás 6 (Capstone): Teljes Weather Report (`Optional.empty()` vs 0°C)",
      "en": "Weather 6 (Capstone): Build the Weather Report",
      "zh": "气象实战 6（综合项目）：构建完整气象报告 (`Optional.empty()` vs 0°C)"
    },
    "summary": {
      "hu": "Fagyhullám-, döntetlen- és áramszünet-biztos időjárás-jelentés idiomatikus Java 23-ban.",
      "en": "Cold-snap-, tie-, and outage-safe Weather Report in idiomatic Java 23.",
      "zh": "用现代 Java 23 编写寒潮、平局与全离线安全的完整气象报告系统。"
    },
    "agenticNote": {
      "hu": "Figyeld meg a `Station::isOnline` + `Optional<Station>` kombinációt: `Optional.empty()` sosem válik hamis `0°C`-szá — próbáld ki a Weather Lab-ban!",
      "en": "`Station::isOnline` + `Optional<Station>` keeps `Optional.empty()` strictly distinct from `0°C`—test it in Weather Lab!",
      "zh": "`Station::isOnline` 与 `Optional<Station>` 将离线与 `0°C` 彻底隔离——快去互动实验场实测！"
    },
    "code": "import java.util.Comparator;\nimport java.util.List;\nimport java.util.Optional;\n\nrecord Station(String name, Optional<Integer> temp) {\n    boolean isOnline() { return temp.isPresent(); }\n}\n\npublic class Main {\n    static Optional<Station> warmest(List<Station> list) {\n        return list.stream()\n                .filter(Station::isOnline)\n                .sorted(Comparator.comparingInt((Station s) -> s.temp().orElseThrow()).reversed()\n                        .thenComparing(Station::name))\n                .findFirst();\n    }\n    public static void main(String[] args) {\n        var readings = List.of(\n                new Station(\"Hill\", Optional.of(-7)),\n                new Station(\"Park\", Optional.of(-2)),\n                new Station(\"Lake\", Optional.empty()));\n        String msg = warmest(readings)\n                .map(w -> \"Warmest: \" + w.name() + \" (\" + w.temp().orElseThrow() + \"C)\")\n                .orElse(\"No active sensors\");\n        System.out.println(msg);\n    }\n}",
    "steps": [
      {
        "line": 11,
        "state": [
          {
            "k": "filter",
            "v": "Station::isOnline (skips Lake)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az offline Lake (`Optional.empty()`) kimarad, míg egy `0°C`-os szenzor aktív maradna!",
          "en": "Offline Lake (`Optional.empty()`) is skipped while any real `0°C` sensor stays active!",
          "zh": "离线湖畔站被过滤，真实 `0°C` 读数完好保留！"
        }
      },
      {
        "line": 14,
        "state": [
          {
            "k": "winner",
            "v": "Optional[Park(-2)]"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Fagyhullámban Park (−2°C) nyer, teljes kimaradásnál pedig `Optional.empty()` tér vissza NPE nélkül.",
          "en": "Park (`-2°C`) wins the cold snap; total outage cleanly returns `Optional.empty()` with zero NPE.",
          "zh": "寒潮中公园站（-2°C）胜出，全部离线则安全返回 `Optional.empty()`。"
        }
      },
      {
        "line": 24,
        "state": [
          {
            "k": "out",
            "v": "Warmest: Park (-2C)"
          }
        ],
        "out": [
          "Warmest: Park (-2C)"
        ],
        "explain": {
          "hu": "Nulla `null`, nulla kivétel, 100% determinisztikus Java 23 záróprojekt!",
          "en": "Zero `null`, zero exceptions, 100% deterministic Java 23 capstone!",
          "zh": "零 `null`、零异常、100% 确定性的 Java 23 综合项目！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért bukik el az a Java Weather Report, amely `s.temp().orElse(0)`-val hasonlít össze szűrés nélkül?",
        "en": "Why does comparing `s.temp().orElse(0)` without filtering break the Weather Report?",
        "zh": "为什么不过滤离线站点就直接比较 `s.temp().orElse(0)` 会出错？"
      },
      "opts": [
        {
          "hu": "Fagyhullámban (−7°C, −2°C, `Optional.empty()`) az offline Lake `0°C`-ként hamisan megnyerné a versenyt!",
          "en": "In a cold snap (−7°C, −2°C, `Optional.empty()`), offline Lake turns into `0°C` and falsely wins!",
          "zh": "寒潮（-7°C、-2°C、空值）中离线湖畔站会变成 `0°C` 误夺最暖称号！"
        },
        {
          "hu": "Mert az `orElse(0)` kivételt dob",
          "en": "`orElse(0)` throws an exception",
          "zh": "`orElse(0)` 会抛异常"
        },
        {
          "hu": "Mert a Java nem tud negatív számot rendezni",
          "en": "Java cannot sort negatives",
          "zh": "Java 不能排序负数"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Az `Optional.empty()` hiányzó adat, nem nulla fok — mindig `.filter(Station::isOnline)` először!",
        "en": "`Optional.empty()` means missing, never zero degrees—always `.filter(Station::isOnline)` first!",
        "zh": "`Optional.empty()` 代表缺失而非零度，必须先 `.filter(Station::isOnline)`！"
      }
    }
  },
  {
    "id": "java-46",
    "num": 46,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "ReAct & Tool-Calling ágens ciklus Java 23 & Spring AI-ban",
      "en": "ReAct & Tool-Calling Agent Loop in Java 23",
      "zh": "Java 23 与 Spring AI 实现 ReAct 智能体循环"
    },
    "summary": {
      "hu": "Lépéskorlátos Reason → Act → Observe ciklus `sealed interface` állapotokkal és allowlist eszközökkel.",
      "en": "Bounded Reason → Act → Observe loop with `sealed` outcomes and an allowlisted tool map.",
      "zh": "结合 `sealed` 状态与白名单工具注册表的有界 ReAct 循环。"
    },
    "agenticNote": {
      "hu": "Spring AI `@Tool` + `maxSteps` korlát garantálja, hogy a vállalati Java ágens sose lépje túl a költségkeretet!",
      "en": "Combining Spring AI `@Tool` with an explicit `maxSteps` cap keeps enterprise Java agents predictable!",
      "zh": "Spring AI `@Tool` 搭配显式 `maxSteps` 上限，保障企业级 Java 智能体完全可控！"
    },
    "code": "import java.util.Map;\nimport java.util.function.Function;\n\npublic class Main {\n    static String runReAct(Map<String, Function<String, String>> tools, int maxSteps) {\n        for (int step = 1; step <= maxSteps; step++) {\n            var fn = tools.get(\"weather\");\n            if (fn != null) return \"[step \" + step + \"] \" + fn.apply(\"Budapest\");\n        }\n        return \"MAX_STEPS_REACHED\";\n    }\n    public static void main(String[] args) {\n        var reg = Map.<String, Function<String, String>>of(\"weather\", c -> c + \": -2C\");\n        System.out.println(runReAct(reg, 4));\n    }\n}",
    "steps": [
      {
        "line": 12,
        "state": [
          {
            "k": "registry",
            "v": "immutable Map.of allowlist"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az immutable `Map.of` csak a jóváhagyott eszközöket engedélyezi.",
          "en": "Immutable `Map.of` enforces a strict tool allowlist.",
          "zh": "不可变 `Map.of` 严格锁定允许调用的工具白名单。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "budget",
            "v": "maxSteps = 4"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `maxSteps` megakadályozza a végtelen tool-calling ciklusokat.",
          "en": "`maxSteps` caps tool-calling iterations cleanly.",
          "zh": "`maxSteps` 杜绝工具死循环。"
        }
      },
      {
        "line": 13,
        "state": [
          {
            "k": "out",
            "v": "[step 1] Budapest: -2C"
          }
        ],
        "out": [
          "[step 1] Budapest: -2C"
        ],
        "explain": {
          "hu": "Tiszta, tesztelhető és Spring DI-be illeszthető ágens-mag.",
          "en": "Clean, unit-testable agent core ready for Spring DI.",
          "zh": "简洁可测且无缝融入 Spring DI 的智能体核心。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes immutable `Map.of` engedélylistában tárolni a Java ReAct ágens eszközeit?",
        "en": "Why store Java ReAct agent tools inside an immutable `Map.of` allowlist?",
        "zh": "为什么建议将 Java ReAct 智能体工具存放在不可变 `Map.of` 白名单中？"
      },
      "opts": [
        {
          "hu": "Megakadályozza, hogy futásidőben ismeretlen/hallucinált vagy nem jóváhagyott műveletek fussanak",
          "en": "Prevents unknown, hallucinated, or unapproved operations from executing at runtime",
          "zh": "彻底阻止运行时执行未知、幻觉或未授权操作"
        },
        {
          "hu": "Engedélyezi a dinamikus JavaScript eval-t",
          "en": "Enables dynamic eval",
          "zh": "启用动态 eval"
        },
        {
          "hu": "Csak 1 eszközt támogat",
          "en": "Supports only 1 tool",
          "zh": "只支持 1 个工具"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A legkisebb jogosultságú, zárt eszközkatalógus az ágens-biztonság alapja.",
        "en": "A closed, least-privilege tool registry is foundational for safe agents.",
        "zh": "封闭的最小权限工具注册表是安全智能体的根基。"
      }
    }
  },
  {
    "id": "java-47",
    "num": 47,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "MCP szerver építése Java 23 & Spring AI MCP-vel",
      "en": "Building an MCP Server with Java 23 & Spring AI",
      "zh": "用 Java 23 与 Spring AI 构建 MCP 服务器"
    },
    "summary": {
      "hu": "`spring-ai-mcp-server-spring-boot-starter`, `banner-mode=off` és `System.err` naplózás.",
      "en": "Expose Spring `@Tool` beans over MCP stdio/SSE with `banner-mode=off` and `System.err` logs.",
      "zh": "基于 Spring AI MCP Starter 暴露 `@Tool` Bean，规范关闭 Banner 与 `System.err` 日志。"
    },
    "agenticNote": {
      "hu": "A Spring AI MCP Server Starter 1 annotációval (`@Tool`) publikálja meglévő Spring szolgáltatásaidat Claude, Cursor és Antigravity klienseknek!",
      "en": "Spring AI MCP Server Starter exposes existing Spring `@Tool` beans straight to Claude, Cursor, and Antigravity!",
      "zh": "Spring AI MCP Starter 仅需 `@Tool` 注解即可将现有 Spring 服务直接暴露给主流 AI IDE！"
    },
    "code": "public class Main {\n    static String handleRpc(String method) {\n        if (\"tools/list\".equals(method)) {\n            return \"{\\\"jsonrpc\\\":\\\"2.0\\\",\\\"id\\\":1,\\\"result\\\":{\\\"tools\\\":[{\\\"name\\\":\\\"warmest_station\\\"}]}}\";\n        }\n        return \"{\\\"jsonrpc\\\":\\\"2.0\\\",\\\"id\\\":1,\\\"error\\\":{\\\"code\\\":-32601,\\\"message\\\":\\\"Method not found\\\"}}\";\n    }\n    public static void main(String[] args) {\n        System.err.println(\"{\\\"event\\\":\\\"spring_mcp_ready\\\"}\");\n        System.out.println(handleRpc(\"tools/list\"));\n        System.out.flush();\n    }\n}",
    "steps": [
      {
        "line": 8,
        "state": [
          {
            "k": "stderr",
            "v": "banner-mode=off + System.err"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Stdio módban minden Spring/Logback naplónak `System.err`-re kell kerülnie.",
          "en": "In stdio mode, Spring banner must be off and all Logback logs routed to `System.err`.",
          "zh": "stdio 模式下必须关闭 Spring Banner 并将 Logback 全部指向 `System.err`。"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "stdout",
            "v": "clean JSON-RPC 2.0"
          }
        ],
        "out": [
          "{\"jsonrpc\":\"2.0\",\"id\":1,\"result\":{\"tools\":[{\"name\":\"warmest_station\"}]}}"
        ],
        "explain": {
          "hu": "Tiszta, egyetlen soros JSON-RPC keret a `stdout`-on.",
          "en": "Pure single-line JSON-RPC frame written to `stdout`.",
          "zh": "向 `stdout` 输出纯净单行 JSON-RPC 响应。"
        }
      },
      {
        "line": 10,
        "state": [
          {
            "k": "flush",
            "v": "System.out.flush()"
          }
        ],
        "out": [
          "{\"jsonrpc\":\"2.0\",\"id\":1,\"result\":{\"tools\":[{\"name\":\"warmest_station\"}]}}"
        ],
        "explain": {
          "hu": "A `System.out.flush()` azonnal kiküldi a keretet a csővezetéken.",
          "en": "`System.out.flush()` delivers the frame immediately across pipes.",
          "zh": "`System.out.flush()` 立即刷新管道缓冲，杜绝宿主等待。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik két `application.properties` beállítás alapvető egy Spring Boot stdio MCP szervernél?",
        "en": "Which two `application.properties` settings are essential for a Spring Boot stdio MCP server?",
        "zh": "Spring Boot stdio MCP 服务器哪两项核心配置必不可少？"
      },
      "opts": [
        {
          "hu": "`spring.main.web-application-type=none` és `spring.main.banner-mode=off` (tiszta `stdout` JSON-RPC-hez)",
          "en": "`spring.main.web-application-type=none` and `spring.main.banner-mode=off` (keeping `stdout` pure JSON-RPC)",
          "zh": "`spring.main.web-application-type=none` 与 `spring.main.banner-mode=off`（保障 `stdout` 纯净）"
        },
        {
          "hu": "`server.port=80` és `debug=true`",
          "en": "`server.port=80` and `debug=true`",
          "zh": "`server.port=80` 与 `debug=true`"
        },
        {
          "hu": "`spring.jpa.show-sql=true` a `stdout`-ra",
          "en": "`spring.jpa.show-sql=true` to `stdout`",
          "zh": "向 `stdout` 打印 SQL"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `web-application-type=none` + `banner-mode=off` + `stderr` naplózás garantálja a hibátlan stdio MCP kommunikációt.",
        "en": "Disabling web server startup and ASCII banners keeps the stdio JSON-RPC pipe spotless.",
        "zh": "关闭 Web 容器与 ASCII Banner 是保障 stdio MCP 通信零故障的关键。"
      }
    }
  },
  {
    "id": "java-48",
    "num": 48,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "Többágenses Virtuális Szálak & `AtomicInteger` Budget Guard",
      "en": "Multi-Agent Virtual Threads & Atomic Budgets",
      "zh": "多智能体虚拟线程编排与原子预算熔断"
    },
    "summary": {
      "hu": "Párhuzamos Loom virtuális szálak közös `AtomicInteger` token-limittel és `shutdownNow()` megszakítással.",
      "en": "Parallel Loom Virtual Threads governed by a shared `AtomicInteger` spend cap.",
      "zh": "用 Loom 虚拟线程叠加 `AtomicInteger` 原子限额实现多智能体并发与熔断。"
    },
    "agenticNote": {
      "hu": "Virtuális szálakon több tucat párhuzamos alágens is alig pár kilobájt RAM-ot fogyaszt, a `BudgetGuard` pedig megvédi a token-keretet!",
      "en": "Dozens of concurrent virtual-thread subagents cost kilobytes of RAM while `BudgetGuard` caps API spend!",
      "zh": "数十个虚拟线程子智能体仅耗数 KB 内存，`BudgetGuard` 精准守住预算红线！"
    },
    "code": "import java.util.concurrent.Executors;\nimport java.util.concurrent.atomic.AtomicInteger;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        var spent = new AtomicInteger(0);\n        final int limit = 1000;\n        try (var exec = Executors.newVirtualThreadPerTaskExecutor()) {\n            var a = exec.submit(() -> spent.addAndGet(400) <= limit ? \"research:ok\" : \"BUDGET_EXCEEDED\");\n            var b = exec.submit(() -> spent.addAndGet(400) <= limit ? \"audit:ok\" : \"BUDGET_EXCEEDED\");\n            System.out.println(a.get() + \" | \" + b.get() + \" | spent=\" + spent.get());\n        }\n    }\n}",
    "steps": [
      {
        "line": 5,
        "state": [
          {
            "k": "spent",
            "v": "AtomicInteger(0) / limit=1000"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Lock-free atomi számláló minden párhuzamos alágens költségének követésére.",
          "en": "Lock-free atomic spend accounting across concurrent virtual threads.",
          "zh": "在并发虚拟线程间无锁精准统计预算。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "Loom",
            "v": "scoped virtual threads"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `try-with-resources` blokk garantálja, hogy kilépéskor minden alágens befejeződött.",
          "en": "`try-with-resources` guarantees all subagents complete before moving on.",
          "zh": "`try-with-resources` 保证退出块前全部子智能体已安全结束。"
        }
      },
      {
        "line": 10,
        "state": [
          {
            "k": "total",
            "v": "800 / 1000"
          }
        ],
        "out": [
          "research:ok | audit:ok | spent=800"
        ],
        "explain": {
          "hu": "Skálázható, tiszta többágenses Java 23 futás.",
          "en": "Scalable, clean multi-agent Java 23 execution.",
          "zh": "高可扩展、清晰的 Java 23 多智能体并发协同。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes `AtomicInteger` (vagy `AtomicLong`) osztályt használni a sima `int` helyett párhuzamos alágensek token-számlálójához?",
        "en": "Why use `AtomicInteger` instead of a plain `int` for a shared token counter across Virtual Threads?",
        "zh": "在多虚拟线程间共享 token 计数器时为何必须用 `AtomicInteger` 而非普通 `int`？"
      },
      "opts": [
        {
          "hu": "Atomi `addAndGet` művelettel elkerüli a versenyhelyzetet és az elveszett frissítéseket lock nélkül",
          "en": "Atomic `addAndGet` avoids race conditions and lost updates without lock contention",
          "zh": "通过原子 `addAndGet` 无锁消除数据竞争与计数丢失"
        },
        {
          "hu": "Mert a Java nem támogat `int`-et",
          "en": "Java has no `int`",
          "zh": "Java 没有 `int`"
        },
        {
          "hu": "Mert automatikusan JSON-ba ment",
          "en": "Auto-saves to JSON",
          "zh": "自动保存 JSON"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Lock-free atomi műveletek tökéletesen illeszkednek a Project Loom virtuális szálakhoz (0 pinning!).",
        "en": "Lock-free atomics pair seamlessly with Loom Virtual Threads with zero carrier pinning!",
        "zh": "无锁原子操作与 Loom 虚拟线程天作之合，零载体线程钉住！"
      }
    }
  },
  {
    "id": "java-49",
    "num": 49,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "Önjavító Java ágensek: `mvn test` + SpotBugs / Checkstyle hurok",
      "en": "Compiler & JUnit 5 Self-Healing Java Agents",
      "zh": "编译器与 JUnit 5 闭环自愈智能体"
    },
    "summary": {
      "hu": "Determinisztikus `javac` + JUnit 5 visszacsatolási kör korlátozott javítási lépésekkel.",
      "en": "Deterministic `javac` + JUnit 5 feedback loop with bounded repair rounds.",
      "zh": "由 `javac` 编译报错与 JUnit 5 断言驱动的确定性自愈闭环。"
    },
    "agenticNote": {
      "hu": "A Java erős típusrendszere és a JUnit 5 pontos `Expected / Actual` kimenete kiváló önjavító jelet ad minden patch után!",
      "en": "Java's strict compiler + JUnit 5's exact `Expected / Actual` diffs power high-precision self-healing!",
      "zh": "Java 严格编译检查叠加 JUnit 5 的精确差异输出为自愈循环提供极高质量信号！"
    },
    "code": "public class Main {\n    static String healLoop(int maxRounds) {\n        for (int r = 1; r <= maxRounds; r++) {\n            String diag = (r == 1) ? \"WeatherTest.java:18 expected: <Optional[0]> but was: <Optional.empty>\" : \"\";\n            if (diag.isEmpty()) return \"GREEN on round \" + r + \" (mvn test)\";\n            System.out.println(\"round \" + r + \" repair -> \" + diag);\n        }\n        return \"ESCALATE\";\n    }\n    public static void main(String[] args) {\n        System.out.println(healLoop(3));\n    }\n}",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "round 1",
            "v": "JUnit 5 caught 0C vs empty bug"
          }
        ],
        "out": [
          "round 1 repair -> WeatherTest.java:18 expected: <Optional[0]> but was: <Optional.empty>"
        ],
        "explain": {
          "hu": "Az 1. körben a JUnit 5 pontosan rámutat a `0°C` vs `Optional.empty()` hibára.",
          "en": "Round 1 pinpoints the `0°C` vs `Optional.empty()` regression with exact line info.",
          "zh": "第 1 轮 JUnit 5 精准捕获 `0°C` 与 `Optional.empty()` 回归缺陷。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "round 2",
            "v": "mvn test GREEN"
          }
        ],
        "out": [
          "round 1 repair -> WeatherTest.java:18 expected: <Optional[0]> but was: <Optional.empty>",
          "GREEN on round 2 (mvn test)"
        ],
        "explain": {
          "hu": "A 2. körben a javított kód zölden átmegy a `mvn test` kapun.",
          "en": "Round 2 passes `mvn test` cleanly after repairing the filter.",
          "zh": "第 2 轮修复过滤逻辑后 `mvn test` 全绿通过。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "cap",
            "v": "max 3 rounds"
          }
        ],
        "out": [
          "round 1 repair -> WeatherTest.java:18 expected: <Optional[0]> but was: <Optional.empty>",
          "GREEN on round 2 (mvn test)"
        ],
        "explain": {
          "hu": "3 sikertelen kör után emberi felülvizsgálatra eszkalál.",
          "en": "Escalates cleanly after 3 rounds to keep CI budgets bounded.",
          "zh": "3 轮未通过则优雅转交人工审核。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes `mvn -q test` parancsot futtatnia a Java kódoló ágensnek minden szerkesztés után?",
        "en": "Why should a Java coding agent run `mvn -q test` after every edit?",
        "zh": "为什么 Java 编程智能体每次改完代码都应运行 `mvn -q test`？"
      },
      "opts": [
        {
          "hu": "Egyetlen lépésben ellenőrzi a fordítást, a típusokat és a JUnit 5 teszteket tömör, zajmentes hibakimenettel",
          "en": "Verifies compilation, types, and JUnit 5 assertions in one quiet, low-noise diagnostic pass",
          "zh": "一步验证编译、静态类型与 JUnit 5 测试，且 `-q` 减少无关日志节省上下文 token"
        },
        {
          "hu": "Letörli a `target/` mappát tesztelés nélkül",
          "en": "Deletes `target/` without testing",
          "zh": "不测直接删除 `target/`"
        },
        {
          "hu": "Élesbe telepíti a kódot",
          "en": "Deploys straight to prod",
          "zh": "直接发布生产"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `-q` (quiet) zászló csökkenti a felesleges Maven letöltési zajt, így több token marad a valódi hibára!",
        "en": "The `-q` flag strips noisy Maven logs so the agent focuses tokens purely on compiler/test errors!",
        "zh": "`-q` 精简冗长构建日志，将宝贵上下文聚焦在真正的报错上！"
      }
    }
  },
  {
    "id": "java-50",
    "num": 50,
    "track": "agentic",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Helyi Vektor RAG & Spring AI `VectorStore`",
      "en": "[PRO] Local Vector RAG & Spring AI `VectorStore`",
      "zh": "[PRO] 本地向量 RAG 与 Spring AI `VectorStore`"
    },
    "summary": {
      "hu": "Koszinusz-hasonlóság Java 23-ban és Spring AI `QuestionAnswerAdvisor` / `pgvector` integráció.",
      "en": "Fast local cosine similarity in Java 23 aligned with Spring AI `VectorStore` and `pgvector`.",
      "zh": "Java 23 高速本地余弦检索，无缝衔接 Spring AI `VectorStore` 与 `pgvector`。"
    },
    "agenticNote": {
      "hu": "A Spring AI `SimpleVectorStore` (helyi JSON) és `PgVectorStore` ugyanazt a `VectorStore` interfészt implementálja — nulla kódátírás fejlesztéstől élesig!",
      "en": "Spring AI's local `SimpleVectorStore` and production `PgVectorStore` share one `VectorStore` interface!",
      "zh": "Spring AI 本地 `SimpleVectorStore` 与生产 `PgVectorStore` 共享同一接口，平滑零改代码上线！"
    },
    "code": "public class Main {\n    static double cosine(double[] a, double[] b) {\n        double dot = 0, na = 0, nb = 0;\n        for (int i = 0; i < a.length; i++) { dot += a[i]*b[i]; na += a[i]*a[i]; nb += b[i]*b[i]; }\n        return (na > 0 && nb > 0) ? dot / (Math.sqrt(na) * Math.sqrt(nb)) : 0.0;\n    }\n    public static void main(String[] args) {\n        double score = cosine(new double[]{0.85, 0.15}, new double[]{0.90, 0.10});\n        System.out.printf(\"Top hit Weather.java#L11 score=%.4f%n\", score);\n    }\n}",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "primitives",
            "v": "double[] (zero boxing)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Primitív `double[]` / `float[]` tömbökön a JVM C2 JIT automatikusan SIMD vektorizálja a ciklust!",
          "en": "On primitive `double[]`/`float[]` arrays, HotSpot C2 JIT auto-vectorizes the loop via SIMD!",
          "zh": "在原生基本类型数组上，HotSpot C2 JIT 会自动触发 SIMD 向量化加速！"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "guard",
            "v": "zero-norm safe (no NaN)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `na > 0 && nb > 0` kizárja a `0.0 / 0.0` (`NaN`) hibát.",
          "en": "Zero-norm check prevents `NaN` scores from breaking Top-K ranking.",
          "zh": "零向量守卫防止 `NaN` 破坏排序。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "score",
            "v": "0.9985"
          }
        ],
        "out": [
          "Top hit Weather.java#L11 score=0.9985"
        ],
        "explain": {
          "hu": "Forráshivatkozással (`Weather.java#L11`) adható át a Spring AI `QuestionAnswerAdvisor`-nak.",
          "en": "Ready to ground Spring AI prompts with exact `Weather.java#L11` citations.",
          "zh": "附带精确源码行号引用注入 Spring AI 上下文。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért fontos primitív `float[]` tömböt használni `List<Float>` helyett Java vektor-keresésben?",
        "en": "Why use primitive `float[]` instead of `List<Float>` for Java vector similarity loops?",
        "zh": "在 Java 向量相似度计算循环中为何必须用 `float[]` 而不是 `List<Float>`？"
      },
      "opts": [
        {
          "hu": "Elkerüli a `Float` objektum-boxingot és pointer-chasingot, így 5–10x gyorsabb és SIMD vektorizálható",
          "en": "Eliminates `Float` object boxing and pointer chasing, unlocking 5–10x speed and JIT SIMD vectorization",
          "zh": "避免 `Float` 装箱与指针跳转，性能提升 5–10 倍并解锁 JIT SIMD 自动向量化"
        },
        {
          "hu": "A `List<Float>` nem támogatja a szorzást",
          "en": "`List<Float>` cannot multiply",
          "zh": "`List<Float>` 无法相乘"
        },
        {
          "hu": "Csak 2 elemig működik `List<Float>`",
          "en": "`List<Float>` holds max 2 items",
          "zh": "`List<Float>` 最多存 2 项"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A folytonos `float[]` tömbök minimális RAM-ot foglalnak és kiaknázzák a CPU L1 cache-t.",
        "en": "Contiguous `float[]` buffers save ~4x RAM and maximize L1 cache throughput.",
        "zh": "连续 `float[]` 内存省去约 4 倍空间并充分发挥 L1 缓存带宽。"
      }
    }
  },
  {
    "id": "java-51",
    "num": 51,
    "track": "agentic",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Homokozós (Sandboxed) Java Ágens-futtatás",
      "en": "[PRO] Sandboxed Java Agent Execution",
      "zh": "[PRO] 沙箱化 Java 智能体安全执行"
    },
    "summary": {
      "hu": "Komponens-szintű `Path.startsWith`, `ProcessBuilder` allowlist és titokmentes `pb.environment()`.",
      "en": "Component-wise `Path.startsWith`, `ProcessBuilder` allowlist, and secret-free `pb.environment()`.",
      "zh": "组件级路径边界校验、`ProcessBuilder` 命令白名单与清理敏感环境变量。"
    },
    "agenticNote": {
      "hu": "Alfolyamat indításakor töröld a `pb.environment()`-ből az LLM API kulcsokat, és csak a `mvn`/`git` engedélylistát hagyd meg!",
      "en": "Scrub API keys from `pb.environment()` before starting child tools and allowlist only `mvn`/`git`!",
      "zh": "拉起子进程前从 `pb.environment()` 清除全部 API 密钥，并严格限定命令白名单！"
    },
    "code": "import java.util.Set;\n\npublic class Main {\n    static final Set<String> ALLOW = Set.of(\"mvn\", \"git\");\n    static boolean isAllowed(String bin) { return ALLOW.contains(bin); }\n    public static void main(String[] args) {\n        System.out.println(\"mvn=\" + isAllowed(\"mvn\") + \" curl=\" + isAllowed(\"curl\"));\n    }\n}",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "allowlist",
            "v": "immutable Set.of(mvn, git)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Default-deny szabály: minden nem listázott bináris elutasítva.",
          "en": "Default-deny policy blocks every unlisted binary.",
          "zh": "默认拒绝策略，拦截一切未列举程序。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "curl",
            "v": "false (BLOCKED)"
          }
        ],
        "out": [
          "mvn=true curl=false"
        ],
        "explain": {
          "hu": "Adatszivárgási és shell eszközök (`curl`, `sh`, `bash`) alapból tiltottak.",
          "en": "Exfiltration and shell tools (`curl`, `sh`, `bash`) are denied.",
          "zh": "外联与任意 Shell 命令默认彻底阻断。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "env",
            "v": "pb.environment().remove(KEY)"
          }
        ],
        "out": [
          "mvn=true curl=false"
        ],
        "explain": {
          "hu": "Konténeres izolációval és `waitFor(30, SECONDS)` időkorláttal együtt teljes Zero-Trust védelmet ad.",
          "en": "Combined with container boundaries and `waitFor(30, SECONDS)` for full zero-trust execution.",
          "zh": "叠加容器边界与 `waitFor(30, SECONDS)` 超时构成完整零信任执行环境。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Hogyan akadályozod meg, hogy egy `ProcessBuilder`-rel elindított teszt kiolvassa a szerver `OPENAI_API_KEY` környezeti változóját?",
        "en": "How do you stop a child process launched via `ProcessBuilder` from reading the host's `OPENAI_API_KEY`?",
        "zh": "如何防止 `ProcessBuilder` 启动的子进程读取宿主机的 `OPENAI_API_KEY`？"
      },
      "opts": [
        {
          "hu": "`pb.environment().remove(\"OPENAI_API_KEY\")` (vagy `.clear()` + csak a szükséges `PATH` visszarakása)",
          "en": "`pb.environment().remove(\"OPENAI_API_KEY\")` (or `.clear()` and keep only minimal `PATH`)",
          "zh": "调用 `pb.environment().remove(...)`（或 `.clear()` 仅保留最小 `PATH`）"
        },
        {
          "hu": "Átnevezed a Java fájl nevét",
          "en": "Rename the Java file",
          "zh": "重命名 Java 文件"
        },
        {
          "hu": "Semmit nem kell tenni, a gyermek nem örökli a környezetet",
          "en": "Child processes never inherit env vars",
          "zh": "子进程默认不继承环境变量"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A gyermekfolyamat alapból megörökli a szülő teljes `System.getenv()` környezetét — mindig szűrd meg!",
        "en": "Child processes inherit the parent's full environment by default—always scrub secrets explicitly!",
        "zh": "子进程默认继承父进程全部环境变量，务必显式剥离敏感密钥！"
      }
    }
  },
  {
    "id": "java-52",
    "num": 52,
    "track": "extensions",
    "tier": "pro",
    "title": {
      "hu": "[PRO] GraalVM Native Image AOT Spring Boot 3.4-hez",
      "en": "[PRO] GraalVM Native Image AOT for Spring Boot 3.4",
      "zh": "[PRO] Spring Boot 3.4 与 GraalVM Native Image AOT"
    },
    "summary": {
      "hu": "`mvn -Pnative native:compile`: 50 ms indulás, tizedakkora RAM és natív bináris!",
      "en": "`mvn -Pnative native:compile`: ~50ms startup, tiny RAM footprint, standalone native binary!",
      "zh": "`mvn -Pnative native:compile`：约 50ms 极速启动、极小内存的原生可执行文件！"
    },
    "agenticNote": {
      "hu": "GraalVM Native Image-dzsel a Spring Boot 3.4 + Spring AI MCP szervered 50 ms alatt indul és JVM telepítés nélkül fut!",
      "en": "GraalVM Native Image turns Spring Boot 3.4 + Spring AI MCP servers into instant-boot native binaries!",
      "zh": "GraalVM Native Image 让 Spring Boot 3.4 + Spring AI MCP 服务器拥有约 50ms 秒级冷启动！"
    },
    "code": "public class Main {\n    public static void main(String[] args) {\n        String cmd = \"mvn -Pnative native:compile\";\n        System.out.println(\"GraalVM AOT build: \" + cmd + \" (~50ms cold start)\");\n    }\n}",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "AOT",
            "v": "Spring Boot AOT engine"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Spring Boot 3.4 AOT motor fordítási időben generálja a bean definíciókat reflexió helyett.",
          "en": "Spring Boot 3.4's AOT engine generates bean wiring at build time instead of runtime reflection.",
          "zh": "Spring Boot 3.4 AOT 引擎在编译期生成 Bean 装配代码，消除启动期反射扫描。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "startup",
            "v": "~50ms vs ~2.5s JVM"
          }
        ],
        "out": [
          "GraalVM AOT build: mvn -Pnative native:compile (~50ms cold start)"
        ],
        "explain": {
          "hu": "Tökéletes scale-to-zero szerver nélküli ágensekhez, Kubernetes podokhoz és MCP CLI-khez!",
          "en": "Ideal for scale-to-zero serverless agents, K8s pods, and local MCP CLI binaries!",
          "zh": "非常适合缩容至零的无服务器智能体、K8s Pod 与本地 MCP 二进制！"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "hint",
            "v": "@RegisterReflectionForBinding"
          }
        ],
        "out": [
          "GraalVM AOT build: mvn -Pnative native:compile (~50ms cold start)"
        ],
        "explain": {
          "hu": "Dinamikus Jackson DTO-knál `@RegisterReflectionForBinding` biztosítja a natív metaadatokat.",
          "en": "Annotate dynamic Jackson DTOs with `@RegisterReflectionForBinding` when needed.",
          "zh": "动态反序列化 DTO 时按需加 `@RegisterReflectionForBinding` 注册元数据。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Milyen fő üzemi előnyt ad a Spring Boot 3.4 GraalVM Native Image (`-Pnative`) profilja?",
        "en": "What key operational advantage does Spring Boot 3.4's GraalVM Native Image (`-Pnative`) provide?",
        "zh": "Spring Boot 3.4 的 GraalVM Native Image (`-Pnative`) 带来什么核心运维优势？"
      },
      "opts": [
        {
          "hu": "Ezredmásodperces (~50ms) hidegindítás, töredék RAM-igény és önálló natív bináris JVM nélkül",
          "en": "~50ms cold start, drastically smaller RAM footprint, and a standalone native executable",
          "zh": "约 50ms 极速冷启动、显著更低的内存占用以及无需安装 JVM 的独立二进制"
        },
        {
          "hu": "Kikapcsolja a Spring DI-t",
          "en": "Disables Spring DI",
          "zh": "禁用 Spring DI"
        },
        {
          "hu": "Python kóddá fordítja a Java-t",
          "en": "Transpiles Java to Python",
          "zh": "把 Java 转成 Python"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ideális Kubernetes autoscalinghez és villámgyors stdio MCP eszközökhöz.",
        "en": "Game-changer for fast Kubernetes autoscaling and local stdio MCP tools.",
        "zh": "在 K8s 秒级弹性扩缩与本地 MCP 工具中极具优势。"
      }
    }
  },
  {
    "id": "java-53",
    "num": 53,
    "track": "extensions",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Java 22/23 Foreign Function & Memory API (`MemorySegment`)",
      "en": "[PRO] Java 23 Foreign Function & Memory API (FFM)",
      "zh": "[PRO] Java 23 外部函数与内存 API（FFM）"
    },
    "summary": {
      "hu": "A régi JNI biztonságos, 100% Java utódja natív C/CUDA/`llama.cpp` könyvtárak hívásához.",
      "en": "The safe, pure-Java successor to JNI for calling native C/CUDA/`llama.cpp` libraries.",
      "zh": "安全、纯 Java 取代传统 JNI 的新一代 API，零胶水代码直连 C/CUDA/`llama.cpp`。"
    },
    "agenticNote": {
      "hu": "Az FFM `Arena.ofConfined()` determinisztikus RAII-szerű off-heap memóriát ad a JVM-en belül `sun.misc.Unsafe` nélkül!",
      "en": "FFM's `Arena.ofConfined()` gives deterministic RAII off-heap memory without dangerous `sun.misc.Unsafe`!",
      "zh": "FFM 的 `Arena.ofConfined()` 无需危险的 `Unsafe` 即可在 JVM 内实现确定性堆外内存管理！"
    },
    "code": "import java.lang.foreign.Arena;\nimport java.lang.foreign.ValueLayout;\n\npublic class Main {\n    public static void main(String[] args) {\n        try (Arena arena = Arena.ofConfined()) {\n            var seg = arena.allocate(ValueLayout.JAVA_INT, 42);\n            System.out.println(\"Off-heap FFM int=\" + seg.get(ValueLayout.JAVA_INT, 0));\n        }\n    }\n}",
    "steps": [
      {
        "line": 5,
        "state": [
          {
            "k": "Arena",
            "v": "confined deterministic off-heap"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `try (Arena arena = Arena.ofConfined())` kilépéskor azonnal felszabadítja az off-heap memóriát — mint a C++ RAII!",
          "en": "`try (Arena arena = Arena.ofConfined())` frees off-heap memory deterministically at scope exit—just like C++ RAII!",
          "zh": "离开 `try` 块瞬间确定性释放堆外内存，媲美 C++ RAII！"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "seg",
            "v": "bounds- & lifetime-checked MemorySegment"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `MemorySegment` határ- és élettartam-ellenőrzött: use-after-free esetén biztonságos kivételt dob, nem segfaultol!",
          "en": "`MemorySegment` enforces bounds and lifetime checks—throwing safely instead of segfaulting!",
          "zh": "`MemorySegment` 强制边界与生命周期检查，越界或释放后访问直接安全抛异常而非段错误！"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "out",
            "v": "Off-heap FFM int=42"
          }
        ],
        "out": [
          "Off-heap FFM int=42"
        ],
        "explain": {
          "hu": "Nulla C JNI ragasztókód — közvetlenül hívhatsz natív AI/BLAS könyvtárakat Java 23-ból!",
          "en": "Zero C JNI glue code needed to call native AI/BLAS libraries straight from Java 23!",
          "zh": "零 JNI C 胶水代码，从 Java 23 直接安全调用原生 AI/BLAS 库！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Milyen régi, veszélyes mechanizmusokat vált ki a Java 22/23 Foreign Function & Memory (FFM) API?",
        "en": "What legacy unsafe mechanisms does Java 22/23's Foreign Function & Memory (FFM) API replace?",
        "zh": "Java 22/23 的 FFM API 旨在取代哪些历史遗留且易出错的机制？"
      },
      "opts": [
        {
          "hu": "A törékeny C JNI ragasztókódot és a nem biztonságos `sun.misc.Unsafe` off-heap hozzáférést",
          "en": "Brittle JNI C glue code and dangerous `sun.misc.Unsafe` off-heap access",
          "zh": "脆弱的 JNI C 胶水代码以及不安全的 `sun.misc.Unsafe` 堆外内存访问"
        },
        {
          "hu": "A Java `Stream` API-t",
          "en": "The Java Streams API",
          "zh": "Java Streams API"
        },
        {
          "hu": "A Spring `RestClient`-et",
          "en": "Spring `RestClient`",
          "zh": "Spring `RestClient`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Az FFM `Arena` + `MemorySegment` egyesíti a natív C sebességet a JVM memóriabiztonságával.",
        "en": "FFM `Arena` + `MemorySegment` combine native C interop speed with JVM memory safety.",
        "zh": "FFM 将原生 C 互操作速度与 JVM 内存安全完美结合。"
      }
    }
  },
  {
    "id": "java-54",
    "num": 54,
    "track": "extensions",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Záróprojekt: Autonóm Java & Spring Repo Auditor Ágens",
      "en": "[PRO] Capstone: Autonomous Java & Spring Repo Auditor",
      "zh": "[PRO] 终极实战：自治 Java 与 Spring 仓库审计智能体"
    },
    "summary": {
      "hu": "Összeköti a `record`/`sealed` biztonságot, Virtual Threads keretet, Spring AI MCP-t és `mvn test` kaput.",
      "en": "Unites `record`/`sealed` safety, Virtual Thread budgets, Spring AI MCP, and `mvn test` gates.",
      "zh": "融合 `record`/`sealed` 类型安全、虚拟线程预算、Spring AI MCP 与 `mvn test` 门禁的终极自治审计智能体。"
    },
    "agenticNote": {
      "hu": "Gratulálunk! Ez a teljes vállalati Java 23 + Spring Boot 3.4 + Spring AI ágens-architektúra — másold ki a kész sablonokat az Ágens Stúdióból!",
      "en": "Congratulations! You've mastered enterprise Java 23 + Spring Boot 3.4 + Spring AI architecture—grab all blueprints in Agentic Studio!",
      "zh": "恭喜通关！你已掌握企业级 Java 23 + Spring Boot 3.4 + Spring AI 智能体架构——前往智能体工坊复制完整蓝图！"
    },
    "code": "import java.util.List;\n\nrecord Finding(String rule, boolean passed) {}\n\npublic class Main {\n    static String audit(List<Finding> checks) {\n        return checks.stream().allMatch(Finding::passed) ? \"PASS\" : \"BLOCK\";\n    }\n    public static void main(String[] args) {\n        var gates = List.of(\n                new Finding(\"optional-no-orElse-0\", true),\n                new Finding(\"virtual-threads-enabled\", true),\n                new Finding(\"mvn-test-green\", true));\n        System.out.println(\"Java & Spring Repo Auditor: \" + audit(gates));\n    }\n}",
    "steps": [
      {
        "line": 6,
        "state": [
          {
            "k": "policy",
            "v": "fail-closed allMatch"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Fail-closed kapu: egyetlen sikertelen szabály is `BLOCK`-ot ad a CI pipeline-ban.",
          "en": "Fail-closed gate: any single failed rule blocks release.",
          "zh": "默认拒绝发布门禁：任意规则失败即拦截。"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "gates",
            "v": "3 / 3 enterprise checks"
          }
        ],
        "out": [],
        "explain": {
          "hu": "`Optional` biztonság, virtuális szálak és `mvn test` egyaránt zöld.",
          "en": "`Optional` safety, Virtual Threads, and `mvn test` all pass.",
          "zh": "`Optional` 安全、虚拟线程与 `mvn test` 全部绿灯。"
        }
      },
      {
        "line": 13,
        "state": [
          {
            "k": "status",
            "v": "PASS"
          }
        ],
        "out": [
          "Java & Spring Repo Auditor: PASS"
        ],
        "explain": {
          "hu": "Készen áll a Spring Boot 3.4 / GraalVM Native Image produkciós kiadásra!",
          "en": "Cleared for Spring Boot 3.4 / GraalVM Native Image production deployment!",
          "zh": "Java 与 Spring 仓库审计通过，可安全发布生产环境！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik 4 pillér alkotja egy vállalati Java 23 / Spring Boot 3.4 AI ágens megbízhatóságát?",
        "en": "Which 4 pillars anchor a reliable enterprise Java 23 / Spring Boot 3.4 AI agent?",
        "zh": "哪四大支柱保障企业级 Java 23 / Spring Boot 3.4 AI 智能体的可靠性？"
      },
      "opts": [
        {
          "hu": "`record` + `sealed` + `Optional`, Virtual Threads + `AtomicInteger` budget, Spring AI `ChatClient`/`@Tool` + `banner-mode=off`, és `mvn test` + `ProcessBuilder` sandbox",
          "en": "`record` + `sealed` + `Optional`, Virtual Threads + `AtomicInteger` budgets, Spring AI `@Tool` + `banner-mode=off`, and `mvn test` + `ProcessBuilder` sandbox",
          "zh": "`record`+`sealed`+`Optional`、虚拟线程+原子预算、Spring AI `@Tool`+关闭 Banner、`mvn test`+`ProcessBuilder` 沙箱"
        },
        {
          "hu": "Mező `@Autowired`, `String` SQL összefűzés, `exposure.include=*` és `System.out` debug print MCP-ben",
          "en": "Field `@Autowired`, raw SQL string concat, `exposure.include=*`, and `System.out` debug prints in MCP",
          "zh": "字段 `@Autowired`、SQL 拼串、`exposure.include=*` 与 MCP 中 `System.out` 调试打印"
        },
        {
          "hu": "Csak kézi tesztelés",
          "en": "Manual testing only",
          "zh": "纯人工测试"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Modern Java 23 + Spring Boot 3.4 + Spring AI ötvözi a típusbiztonságot, a Loom skálázhatóságot és a vállalati irányíthatóságot.",
        "en": "Modern Java 23 + Spring Boot 3.4 + Spring AI unites type safety, Loom scalability, and enterprise governance.",
        "zh": "现代 Java 23 + Spring Boot 3.4 + Spring AI 兼得强类型安全、Loom 高并发与企业级可治理性。"
      }
    }
  }
];
window.ACADEMY_LESSONS = [...window.ACADEMY_LESSONS_PART1, ...window.ACADEMY_LESSONS_PART2];
