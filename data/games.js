window.ACADEMY_GAMES = {
  "predict": [
    {
      "title": {
        "hu": "`Optional.of(0)` vs `Optional.empty()`",
        "en": "`Optional.of(0)` vs `Optional.empty()`",
        "zh": "`Optional.of(0)` 对比 `Optional.empty()`"
      },
      "prompt": {
        "hu": "Mit ír ki ez a Java 23 kódrészlet?",
        "en": "What does this Java 23 snippet print?",
        "zh": "以下 Java 23 代码会输出什么？"
      },
      "code": "var t = Optional.of(0);\nSystem.out.println(t.map(v -> v + \"C\").orElse(\"OFFLINE\"));",
      "options": [
        {
          "hu": "`0C`",
          "en": "`0C`",
          "zh": "`0C`"
        },
        {
          "hu": "`OFFLINE`",
          "en": "`OFFLINE`",
          "zh": "`OFFLINE`"
        },
        {
          "hu": "`Optional[0]`",
          "en": "`Optional[0]`",
          "zh": "`Optional[0]`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A `0` jelen lévő érték az `Optional`-ben, így `.map(...)` lefut és `0C` íródik ki.",
        "en": "`0` is present inside `Optional`, so `.map(...)` runs and prints `0C`.",
        "zh": "`0` 是 `Optional` 中的有效值，`.map(...)` 执行并输出 `0C`。"
      }
    },
    {
      "title": {
        "hu": "`Optional.orElse` mohó kiértékelése",
        "en": "Eager Evaluation in `Optional.orElse`",
        "zh": "`Optional.orElse` 立即求值陷阱"
      },
      "prompt": {
        "hu": "Lefut-e a `slowCall()` ebben a Java sorban?",
        "en": "Does `slowCall()` execute in this Java line?",
        "zh": "下面这行 Java 代码会执行 `slowCall()` 吗？"
      },
      "code": "Optional.of(\"cached\").orElse(slowCall());",
      "options": [
        {
          "hu": "Igen! Az `orElse(...)` argumentuma MINDIG kiértékelődik — használj `orElseGet(this::slowCall)`-t!",
          "en": "Yes! `orElse(...)` ALWAYS evaluates its argument eagerly—use `orElseGet(this::slowCall)`!",
          "zh": "会！`orElse(...)` 的参数总是立即求值——必须改用惰性的 `orElseGet(this::slowCall)`！"
        },
        {
          "hu": "Nem, mert az `Optional` nem üres",
          "en": "No, because `Optional` is present",
          "zh": "不会，因为 `Optional` 有值"
        },
        {
          "hu": "Fordítási hiba",
          "en": "Compile error",
          "zh": "编译错误"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A Java a metódusargumentumokat hívás előtt értékeli ki; lusta fallbackhez mindig `orElseGet` kell.",
        "en": "Java evaluates method arguments before invocation; always use `orElseGet` for lazy fallbacks.",
        "zh": "Java 在方法调用前先求值参数，惰性回退务必用 `orElseGet`。"
      }
    },
    {
      "title": {
        "hu": "`List.of` és `null`",
        "en": "`List.of` with `null`",
        "zh": "`List.of` 遇到 `null`"
      },
      "prompt": {
        "hu": "Mi történik `List.of(\"Hill\", null)` futtatásakor?",
        "en": "What happens when running `List.of(\"Hill\", null)`?",
        "zh": "运行 `List.of(\"Hill\", null)` 会发生什么？"
      },
      "code": "var list = List.of(\"Hill\", null);",
      "options": [
        {
          "hu": "`NullPointerException`",
          "en": "`NullPointerException`",
          "zh": "`NullPointerException`"
        },
        {
          "hu": "2 elemű lista jön létre",
          "en": "Creates a 2-element list",
          "zh": "创建 2 元素列表"
        },
        {
          "hu": "1 elemű lista `[\"Hill\"]`",
          "en": "1-element list `[\"Hill\"]`",
          "zh": "1 元素列表 `[\"Hill\"]`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A `List.of`, `Set.of` és `Map.of` szigorúan tiltják a `null` elemeket.",
        "en": "`List.of`, `Set.of`, and `Map.of` strictly reject `null` elements.",
        "zh": "`List.of`、`Set.of`、`Map.of` 严格禁止 `null` 元素。"
      }
    },
    {
      "title": {
        "hu": "`flatMap(Optional::stream)`",
        "en": "`flatMap(Optional::stream)`",
        "zh": "`flatMap(Optional::stream)` 过滤解包"
      },
      "prompt": {
        "hu": "Mit ír ki ez a Stream lánc?",
        "en": "What does this Stream chain print?",
        "zh": "这段 Stream 流水线会打印什么？"
      },
      "code": "var out = List.of(Optional.of(-2), Optional.<Integer>empty(), Optional.of(0))\n    .stream().flatMap(Optional::stream).toList();\nSystem.out.println(out);",
      "options": [
        {
          "hu": "`[-2, 0]`",
          "en": "`[-2, 0]`",
          "zh": "`[-2, 0]`"
        },
        {
          "hu": "`[-2]`",
          "en": "`[-2]`",
          "zh": "`[-2]`"
        },
        {
          "hu": "`[-2, null, 0]`",
          "en": "`[-2, null, 0]`",
          "zh": "`[-2, null, 0]`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Kiszűri az `Optional.empty()`-t, és kicsomagolja mind a `-2`-t, mind a `0`-t.",
        "en": "Drops `Optional.empty()` and unwraps both `-2` and `0` cleanly.",
        "zh": "剔除 `Optional.empty()` 并安全解包 `-2` 与 `0`。"
      }
    },
    {
      "title": {
        "hu": "`Path.startsWith` testvérkönyvtáron",
        "en": "`Path.startsWith` on Sibling Directory",
        "zh": "`Path.startsWith` 校验同级目录"
      },
      "prompt": {
        "hu": "Mit ad ki a `System.out.println`?",
        "en": "What does `System.out.println` output?",
        "zh": "`System.out.println` 会输出什么？"
      },
      "code": "Path root = Path.of(\"/work\");\nPath other = Path.of(\"/work2/secret.txt\");\nSystem.out.println(other.startsWith(root));",
      "options": [
        {
          "hu": "`false` (komponensenként hasonlít!)",
          "en": "`false` (compares path components!)",
          "zh": "`false`（按路径组件比对！）"
        },
        {
          "hu": "`true`",
          "en": "`true`",
          "zh": "`true`"
        },
        {
          "hu": "Kivétel",
          "en": "Exception",
          "zh": "抛异常"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A `Path.startsWith(Path)` könyvtár-komponensenként ellenőrzi a határt, nem nyers karakter-prefixként!",
        "en": "`Path.startsWith(Path)` matches whole path segments, blocking sibling-dir bypasses!",
        "zh": "`Path.startsWith(Path)` 按完整目录段匹配，天然阻断同级目录前缀绕过！"
      }
    }
  ],
  "builder": [
    {
      "title": {
        "hu": "Építs `Optional.empty()`-biztos `warmest` metódust",
        "en": "Build an `Optional.empty()`-Safe `warmest` Method",
        "zh": "组装安全处理 `Optional.empty()` 的 `warmest` 方法"
      },
      "correctLines": [
        "static Optional<Station> warmest(List<Station> list) {",
        "    return list.stream()",
        "            .filter(Station::isOnline)",
        "            .sorted(Comparator.comparingInt((Station s) -> s.temp().orElseThrow()).reversed())",
        "            .findFirst();",
        "}"
      ],
      "scrambledOrder": [
        2,
        0,
        1,
        4,
        3,
        5
      ],
      "hint": {
        "hu": "Szignatúra → `list.stream()` → `.filter(Station::isOnline)` → `.sorted(...)` → `.findFirst()`.",
        "en": "Header → `list.stream()` → `.filter(Station::isOnline)` → `.sorted(...)` → `.findFirst()`.",
        "zh": "依次为方法头、流化、过滤在线、降序排序、`findFirst()`。"
      }
    },
    {
      "title": {
        "hu": "Virtuális szálak `try-with-resources` blokkban",
        "en": "Scoped Virtual Threads Executor",
        "zh": "作用域虚拟线程执行器"
      },
      "correctLines": [
        "try (var exec = Executors.newVirtualThreadPerTaskExecutor()) {",
        "    var f1 = exec.submit(() -> poll(\"Hill\"));",
        "    var f2 = exec.submit(() -> poll(\"Park\"));",
        "    return f1.get() + \" | \" + f2.get();",
        "}"
      ],
      "scrambledOrder": [
        1,
        0,
        3,
        2,
        4
      ],
      "hint": {
        "hu": "`try (var exec = ...)` először, két `exec.submit`, majd `f1.get()` + `f2.get()`.",
        "en": "Open `try` executor first, submit both tasks, then combine `.get()` results.",
        "zh": "先开启 `try` 执行器，提交两个任务，最后汇总 `.get()`。"
      }
    },
    {
      "title": {
        "hu": "Kimerítő `sealed interface` + `switch`",
        "en": "Exhaustive `sealed interface` `switch`",
        "zh": "穷举 `sealed interface` `switch`"
      },
      "correctLines": [
        "sealed interface Outcome permits Ok, Err {}",
        "static String render(Outcome o) {",
        "    return switch (o) {",
        "        case Ok(var d) -> \"OK:\" + d;",
        "        case Err(var r) -> \"ERR:\" + r;",
        "    };",
        "}"
      ],
      "scrambledOrder": [
        1,
        0,
        2,
        4,
        3,
        5,
        6
      ],
      "hint": {
        "hu": "`sealed interface` deklaráció, metódusfej, `switch (o)`, két `case` ág.",
        "en": "Declare `sealed interface`, method header, `switch (o)`, and both record patterns.",
        "zh": "依次声明密封接口、方法头、`switch` 表达式与两个记录模式分支。"
      }
    },
    {
      "title": {
        "hu": "Biztonságos `ProcessBuilder` tesztfuttató",
        "en": "Safe `ProcessBuilder` Test Runner",
        "zh": "安全 `ProcessBuilder` 测试运行器"
      },
      "correctLines": [
        "var pb = new ProcessBuilder(List.of(\"mvn\", \"-q\", \"test\"));",
        "pb.environment().remove(\"OPENAI_API_KEY\");",
        "pb.redirectErrorStream(true);",
        "Process p = pb.start();",
        "boolean ok = p.waitFor(30, TimeUnit.SECONDS);"
      ],
      "scrambledOrder": [
        2,
        0,
        1,
        4,
        3
      ],
      "hint": {
        "hu": "`ProcessBuilder`, titok törlése, `redirectErrorStream(true)`, `start()`, `waitFor`.",
        "en": "Build command, scrub env secret, merge stderr, start process, await with timeout.",
        "zh": "构造命令、清理密钥、合并错误流、启动进程、限时等待。"
      }
    }
  ],
  "arena": [
    {
      "title": {
        "hu": "Streams & Loom Aréna #1: Carrier Pinning",
        "en": "Streams & Loom Arena #1: Carrier Pinning",
        "zh": "Stream 与 Loom 竞技场 #1：载体线程钉住"
      },
      "prompt": {
        "hu": "Java 21–23 virtuális szálakon egy `synchronized` blokk belsejében hívsz lassú HTTP/LLM I/O-t. Mi a jobb választás?",
        "en": "You perform slow HTTP/LLM I/O inside a `synchronized` block on Java 21–23 Virtual Threads. What should you use instead?",
        "zh": "在 Java 21–23 虚拟线程的 `synchronized` 块中执行耗时 HTTP/LLM I/O，应改用什么？"
      },
      "options": [
        {
          "hu": "`ReentrantLock` vagy `Semaphore` (engedve a virtuális szál lecsatolását I/O várakozáskor)",
          "en": "`ReentrantLock` or `Semaphore` so the virtual thread unmounts cleanly during I/O",
          "zh": "改用 `ReentrantLock` 或 `Semaphore`，允许 I/O 阻塞时卸载虚拟线程"
        },
        {
          "hu": "Dupla `synchronized` blokk",
          "en": "Nested `synchronized` blocks",
          "zh": "嵌套 `synchronized`"
        },
        {
          "hu": "`Thread.sleep(60000)`",
          "en": "`Thread.sleep(60000)`",
          "zh": "`Thread.sleep(60000)`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A `ReentrantLock` elkerüli a carrier-thread pinninget és megőrzi a Loom áteresztőképességét.",
        "en": "`ReentrantLock` eliminates carrier pinning and preserves Loom's I/O throughput.",
        "zh": "`ReentrantLock` 避免载体线程钉住，充分发挥 Loom 高吞吐优势。"
      }
    },
    {
      "title": {
        "hu": "Streams & Loom Aréna #2: `Collectors.toMap` ütközés",
        "en": "Streams & Loom Arena #2: Duplicate Key Crash",
        "zh": "Stream 与 Loom 竞技场 #2：重复键崩溃"
      },
      "prompt": {
        "hu": "Az API két `Park` mérést küldött ugyanabban a kötegben, és a `Collectors.toMap(Station::name, Station::temp)` elszállt. Mi a javítás?",
        "en": "Two `Park` readings arrive in one batch and `Collectors.toMap(Station::name, Station::temp)` crashes. How do you fix it?",
        "zh": "同一批次收到两条 `Park` 读数，导致 `Collectors.toMap` 崩溃，如何修复？"
      },
      "options": [
        {
          "hu": "Adj meg 3. merge függvényt: `Collectors.toMap(Station::name, Station::temp, (prev, next) -> next)`",
          "en": "Supply a 3rd merge function: `Collectors.toMap(Station::name, Station::temp, (prev, next) -> next)`",
          "zh": "传入第 3 个合并函数：`Collectors.toMap(..., (prev, next) -> next)`"
        },
        {
          "hu": "Használj `parallelStream()`-et",
          "en": "Switch to `parallelStream()`",
          "zh": "改用 `parallelStream()`"
        },
        {
          "hu": "Töröld a `Station` record-ot",
          "en": "Delete the `Station` record",
          "zh": "删除 `Station` 记录"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A merge függvény egyértelműen eldönti, hogy az újabb vagy a melegebb mérés maradjon meg.",
        "en": "The merge resolver explicitly chooses whether the newer or warmer reading wins.",
        "zh": "合并函数明确约定保留最新或更高温度读数。"
      }
    },
    {
      "title": {
        "hu": "Streams & Loom Aréna #3: Kivonásos komparátor",
        "en": "Streams & Loom Arena #3: Subtraction Overflow",
        "zh": "Stream 与 Loom 竞技场 #3：相减溢出"
      },
      "prompt": {
        "hu": "Miért veszélyes `list.sort((a, b) -> a.score() - b.score())` Java-ban?",
        "en": "Why is `list.sort((a, b) -> a.score() - b.score())` unsafe in Java?",
        "zh": "为什么 `list.sort((a, b) -> a.score() - b.score())` 在 Java 中不安全？"
      },
      "options": [
        {
          "hu": "Integer overflow esetén rossz előjelet ad — használj `Comparator.comparingInt(Item::score)`-t!",
          "en": "Integer overflow flips the sign—always use `Comparator.comparingInt(Item::score)`!",
          "zh": "整数溢出时会反转符号——必须改用 `Comparator.comparingInt(Item::score)`！"
        },
        {
          "hu": "Mert a lambda nem támogatja a `-`-t",
          "en": "Lambdas forbid `-`",
          "zh": "Lambda 不支持 `-`"
        },
        {
          "hu": "Csak `String`-re működik",
          "en": "Strings only",
          "zh": "仅支持字符串"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "`Integer.compare` és `Comparator.comparingInt` 100%-ban mentes a túlcsordulástól.",
        "en": "`Integer.compare` and `Comparator.comparingInt` are completely overflow-proof.",
        "zh": "`Integer.compare` 与 `Comparator.comparingInt` 完全免疫溢出。"
      }
    },
    {
      "title": {
        "hu": "Streams & Loom Aréna #4: Elnyelt megszakítás",
        "en": "Streams & Loom Arena #4: Swallowed Interrupt",
        "zh": "Stream 与 Loom 竞技场 #4：吞掉中断信号"
      },
      "prompt": {
        "hu": "Egy háttér-ágens nem hajlandó leállni Kubernetes `SIGTERM` jelzésre. Mi a hiba ebben a catch ágban?",
        "en": "A background agent ignores Kubernetes `SIGTERM` shutdown. What is wrong with this catch block?",
        "zh": "后台智能体在 Kubernetes `SIGTERM` 时拒绝退出，这段 catch 错在哪里？"
      },
      "code": "catch (InterruptedException e) { log.warn(\"interrupted\"); }",
      "options": [
        {
          "hu": "Hiányzik a `Thread.currentThread().interrupt();` — az interrupt flag elveszett!",
          "en": "Missing `Thread.currentThread().interrupt();`—the interrupt flag was cleared and lost!",
          "zh": "缺少 `Thread.currentThread().interrupt();`，中断标志被清除后丢失！"
        },
        {
          "hu": "A `log.warn` túl hangos",
          "en": "`log.warn` is too loud",
          "zh": "`log.warn` 太吵"
        },
        {
          "hu": "A `catch` helyett `finally` kell",
          "en": "Use `finally` instead",
          "zh": "应换成 `finally`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Mindig állítsd vissza az interrupt jelzőt és lépj ki tisztán a ciklusból.",
        "en": "Always restore the interrupt flag and exit loops promptly.",
        "zh": "务必恢复中断状态并尽快退出循环。"
      }
    },
    {
      "title": {
        "hu": "Streams & Loom Aréna #5: Sekélyen immutable `record`",
        "en": "Streams & Loom Arena #5: Shallow Record Immutability",
        "zh": "Stream 与 Loom 竞技场 #5：记录类浅不可变"
      },
      "prompt": {
        "hu": "Egy `record Report(List<String> items)` mezőjébe egy külső hívó `ArrayList.add()`-del belenyúlt! Hogyan zárod le?",
        "en": "A caller mutated the `ArrayList` passed into `record Report(List<String> items)`! How do you lock it down?",
        "zh": "调用方在外部修改了传入 `record Report(List<String> items)` 的 `ArrayList`！如何加固？"
      },
      "options": [
        {
          "hu": "Kompakt konstruktorban: `public Report { items = List.copyOf(items); }`",
          "en": "In the compact constructor: `public Report { items = List.copyOf(items); }`",
          "zh": "在紧凑构造函数中写：`public Report { items = List.copyOf(items); }`"
        },
        {
          "hu": "A `final` kulcsszó hozzáadásával",
          "en": "Add `final` to the record",
          "zh": "给记录加 `final`"
        },
        {
          "hu": "Semmit nem lehet tenni",
          "en": "Nothing can be done",
          "zh": "无能为力"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A `List.copyOf` garantálja a valódi megváltoztathatatlanságot a rekord belsejében.",
        "en": "`List.copyOf` seals collection fields for true deep immutability.",
        "zh": "`List.copyOf` 为集合字段筑起真正的深度不可变防线。"
      }
    }
  ],
  "agentRouter": [
    {
      "title": {
        "hu": "Ágens Router #1: Nagy párhuzamosságú Spring Boot 3.4 I/O",
        "en": "Agent Router #1: Scaling Blocking LLM/HTTP Calls",
        "zh": "智能体路由 #1：高并发 LLM/HTTP 调度"
      },
      "scenario": {
        "hu": "A Spring Boot 3.4 alkalmazás 1000 egyidejű LLM és adatbázis hívást szolgál ki egyszerű szinkron `RestClient` kóddal.",
        "en": "Your Spring Boot 3.4 service handles 1,000 concurrent LLM and DB calls using simple synchronous `RestClient` code.",
        "zh": "Spring Boot 3.4 服务需要用简洁同步的 `RestClient` 支撑 1000 并发大模型与数据库调用。"
      },
      "options": [
        {
          "hu": "`spring.threads.virtual.enabled=true` (Project Loom Virtuális Szálak) + `Semaphore` API-limittel",
          "en": "`spring.threads.virtual.enabled=true` (Loom Virtual Threads) + `Semaphore` for upstream caps",
          "zh": "开启 `spring.threads.virtual.enabled=true`（虚拟线程）并用 `Semaphore` 限制上游速率"
        },
        {
          "hu": "1000 platform OS szál létrehozása",
          "en": "Allocate 1,000 heavy OS platform threads",
          "zh": "创建 1000 个重量级平台 OS 线程"
        },
        {
          "hu": "Egyetlen szálra sorosítani minden kérést",
          "en": "Serialize all requests on 1 thread",
          "zh": "全部请求单线程排队"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Virtuális szálakkal egyszerű marad a kód, mégis WebFlux-szintű párhuzamosságot nyújt!",
        "en": "Virtual Threads keep code simple while delivering massive I/O concurrency!",
        "zh": "虚拟线程让简洁同步代码坐享超高并发 I/O 吞吐！"
      }
    },
    {
      "title": {
        "hu": "Ágens Router #2: Típusos LLM válasz Java-ban",
        "en": "Agent Router #2: Typed LLM Extraction in Spring AI",
        "zh": "智能体路由 #2：Spring AI 强类型抽取"
      },
      "scenario": {
        "hu": "Az LLM válaszából garantált mezőkkel rendelkező `BugFinding` Java objektumot kell kinyerni.",
        "en": "Extract a guaranteed typed `BugFinding` Java object from an LLM response in Spring AI.",
        "zh": "需要从大模型响应中稳定提取强类型的 `BugFinding` Java 对象。"
      },
      "options": [
        {
          "hu": "`chatClient.prompt().user(...).call().entity(BugFinding.class)` kompakt konstruktor validációval",
          "en": "`chatClient.prompt().user(...).call().entity(BugFinding.class)` with compact constructor invariants",
          "zh": "`chatClient.prompt().user(...).call().entity(BugFinding.class)` 配合紧凑构造校验"
        },
        {
          "hu": "`String.split(\",\")` nyers szövegen",
          "en": "`String.split(\",\")` on free text",
          "zh": "对自由文本用 `String.split(\",\")`"
        },
        {
          "hu": "Kézi HTML parszolás",
          "en": "Parse as HTML",
          "zh": "按 HTML 解析"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Automatikus JSON Schema kényszerítés + típusos Java `record` deszerializáció.",
        "en": "Automatic JSON Schema formatting plus strongly typed Java `record` validation.",
        "zh": "自动注入 JSON Schema 约束并反序列化为强类型 Java 记录。"
      }
    },
    {
      "title": {
        "hu": "Ágens Router #3: Gyors konténer-indítás",
        "en": "Agent Router #3: Sub-100ms Cold Start Java MCP",
        "zh": "智能体路由 #3：亚百毫秒冷启动 Java MCP"
      },
      "scenario": {
        "hu": "Egy Spring AI MCP eszközt akarsz futtatni helyi IDE pluginban ~50ms hidegindítással.",
        "en": "Run a Spring AI MCP server as a local IDE plugin with ~50ms cold startup.",
        "zh": "希望将 Spring AI MCP 服务器作为本地 IDE 插件运行，要求约 50ms 冷启动。"
      },
      "options": [
        {
          "hu": "Spring Boot 3.4 AOT + GraalVM Native Image (`mvn -Pnative native:compile`)",
          "en": "Spring Boot 3.4 AOT + GraalVM Native Image (`mvn -Pnative native:compile`)",
          "zh": "Spring Boot 3.4 AOT 叠加 GraalVM Native Image（`mvn -Pnative native:compile`）"
        },
        {
          "hu": "Teljes `-Xmx8g` debug JVM indítás minden hívásra",
          "en": "Boot a fresh `-Xmx8g` debug JVM per call",
          "zh": "每次调用冷启动 8GB 调试 JVM"
        },
        {
          "hu": "Applets a böngészőben",
          "en": "Java Applets",
          "zh": "Java Applet"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A GraalVM Native Image elhozza a natív bináris indulási sebességet a Spring Boot 3.4 világába.",
        "en": "GraalVM Native Image gives Spring Boot 3.4 true native binary startup speeds.",
        "zh": "GraalVM Native Image 为 Spring Boot 3.4 带来媲美原生二进制的极速启动。"
      }
    },
    {
      "title": {
        "hu": "Ágens Router #4: Gyors egységtesztelés DI-vel",
        "en": "Agent Router #4: 50ms Agent Service Tests",
        "zh": "智能体路由 #4：50ms 级快速单元测试"
      },
      "scenario": {
        "hu": "A kódoló ágens 20-szor futtatja a teszteket iterációnként — hogyan kerüld el az 5 másodperces Spring kontextus-indítást?",
        "en": "Your coding agent runs tests 20 times per task—how do you avoid 5-second Spring context startups on every unit test?",
        "zh": "编码智能体单任务需跑 20 次测试，如何避免每次单测都耗 5 秒启动 Spring 上下文？"
      },
      "options": [
        {
          "hu": "Konstruktor-injektálás (`private final`) + sima JUnit 5 unit tesztek (és `@WebMvcTest` csak web-rétegre)",
          "en": "Constructor injection (`private final`) + plain JUnit 5 unit tests (plus `@WebMvcTest` for web slices)",
          "zh": "使用构造器注入（`private final`）编写纯 JUnit 5 单测，Web 层按需用 `@WebMvcTest`"
        },
        {
          "hu": "Minden tesztre `@SpringBootTest` + teljes adatbázis-újraindítás",
          "en": "`@SpringBootTest` + full DB reboot on every single test",
          "zh": "每个测试都 `@SpringBootTest` 重启全库"
        },
        {
          "hu": "Tesztek kikapcsolása `-DskipTests`-szel",
          "en": "Skip tests via `-DskipTests`",
          "zh": "用 `-DskipTests` 跳过测试"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A gyors tesztpiramis megsokszorozza az önjavító ágensek sebességét és pontosságát.",
        "en": "A fast test pyramid multiplies both developer and self-healing agent velocity.",
        "zh": "高效测试金字塔成倍提升人类与自愈智能体的迭代效率。"
      }
    }
  ],
  "mcpLab": [
    {
      "title": {
        "hu": "MCP & Biztonság #1: Spring ASCII Banner",
        "en": "MCP & Safety #1: The Spring ASCII Banner Bug",
        "zh": "MCP 与安全 #1：Spring ASCII Banner 故障"
      },
      "prompt": {
        "hu": "A Spring Boot MCP stdio szervered indításkor elbukik `Unexpected token` JSON hibával a kliensben. Mi az ok?",
        "en": "Your Spring Boot stdio MCP server fails on startup with `Unexpected token` JSON errors in the host. Why?",
        "zh": "Spring Boot stdio MCP 服务器启动即报 `Unexpected token` JSON 解析错误，原因是什么？"
      },
      "options": [
        {
          "hu": "A Spring ASCII banner és a konzol Logback naplók a `stdout`-ra íródtak — állítsd `banner-mode=off`-ra és irányítsd a logot `System.err`-re!",
          "en": "Spring's ASCII banner and console logs wrote to `stdout`—set `banner-mode=off` and log strictly to `System.err`!",
          "zh": "Spring ASCII Banner 与控制台日志输出到了 `stdout`——必须关闭 Banner 并将日志导向 `System.err`！"
        },
        {
          "hu": "A Java nem tud UTF-8-at írni",
          "en": "Java cannot emit UTF-8",
          "zh": "Java 不支持 UTF-8"
        },
        {
          "hu": "A Maven verzió túl új",
          "en": "Maven is too new",
          "zh": "Maven 版本太新"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A leggyakoribb Spring AI MCP stdio buktató — `banner-mode=off` + `System.err` 100%-ban megoldja!",
        "en": "The #1 Spring Boot stdio MCP gotcha—solved completely by `banner-mode=off` + `System.err`!",
        "zh": "这是 Spring Boot stdio MCP 最常见的坑，关闭 Banner 并将日志切至 `System.err` 即可彻底解决！"
      }
    },
    {
      "title": {
        "hu": "MCP & Biztonság #2: Actuator védelem",
        "en": "MCP & Safety #2: Actuator Exposure Audit",
        "zh": "MCP 与安全 #2：Actuator 暴露审计"
      },
      "prompt": {
        "hu": "Egy audit során `management.endpoints.web.exposure.include=*` sort találsz az `application.yml`-ben. Mit teszel?",
        "en": "During an audit you spot `management.endpoints.web.exposure.include=*` in `application.yml`. What should you do?",
        "zh": "审计发现 `application.yml` 中写了 `management.endpoints.web.exposure.include=*`，应如何整改？"
      },
      "options": [
        {
          "hu": "Szűkítsd engedélylistára (`health,info`) és védd Spring Security-vel / belső management porttal",
          "en": "Restrict to a minimal allowlist (`health,info`) and isolate behind Spring Security / internal management port",
          "zh": "收缩为最小白名单（`health,info`），并用 Spring Security 与内网管理端口隔离"
        },
        {
          "hu": "Hagyd úgy, hasznos debugolni",
          "en": "Leave it open for convenience",
          "zh": "保持全开放方便调试"
        },
        {
          "hu": "Kapcsold ki a HTTPS-t is",
          "en": "Disable HTTPS too",
          "zh": "顺便关闭 HTTPS"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A nyitott `/actuator/env` vagy `/actuator/heapdump` azonnali kritikus biztonsági incidens!",
        "en": "Public `/actuator/env` or `/actuator/heapdump` is an immediate critical security finding!",
        "zh": "公网暴露 `env` 或 `heapdump` 属于高危安全事故！"
      }
    },
    {
      "title": {
        "hu": "MCP & Biztonság #3: Titok-szivárgás `record.toString()`-ben",
        "en": "MCP & Safety #3: Secret Leak in `record.toString()`",
        "zh": "MCP 与安全 #3：`record.toString()` 密钥泄漏"
      },
      "prompt": {
        "hu": "Egy `record ApiConfig(String model, String apiKey)` objektumot kiírsz a naplóba. Mi történik alapértelmezetten?",
        "en": "You log a `record ApiConfig(String model, String apiKey)` instance. What happens by default?",
        "zh": "直接将 `record ApiConfig(String model, String apiKey)` 打印到日志会怎样？"
      },
      "options": [
        {
          "hu": "A nyers `apiKey` kiszivárog a naplóba! Írd felül a `toString()`-et maszkolással (`***`)!",
          "en": "The raw `apiKey` leaks verbatim into logs! Override `toString()` to mask it as `***`!",
          "zh": "明文 `apiKey` 会直接泄漏进日志！务必重写 `toString()` 掩码为 `***`！"
        },
        {
          "hu": "A Java automatikusan elrejti a `Key` végű mezőket",
          "en": "Java auto-masks fields ending in `Key`",
          "zh": "Java 会自动掩码 `Key` 结尾字段"
        },
        {
          "hu": "Üres string íródik ki",
          "en": "Prints an empty string",
          "zh": "打印空字符串"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Mindig írd felül `toString()`-et és használj `@JsonIgnore`-t érzékeny konfigurációs rekordokon.",
        "en": "Always override `toString()` and add `@JsonIgnore` on sensitive config records.",
        "zh": "敏感配置记录类务必重写 `toString()` 并标注 `@JsonIgnore`。"
      }
    },
    {
      "title": {
        "hu": "MCP & Biztonság #4: Biztonságos `ProcessBuilder`",
        "en": "MCP & Safety #4: Injection-Proof `ProcessBuilder`",
        "zh": "MCP 与安全 #4：防注入 `ProcessBuilder`"
      },
      "prompt": {
        "hu": "Melyik Java hívás védett parancs-injekció ellen egy MCP tesztfuttatóban?",
        "en": "Which Java call is immune to command injection in an MCP test runner?",
        "zh": "在 Java MCP 测试工具中哪条进程调用免疫命令注入？"
      },
      "options": [
        {
          "hu": "`new ProcessBuilder(List.of(\"mvn\", \"-q\", \"test\", \"-Dtest=\" + safeTestName))` (regex-validált névvel, shell nélkül)",
          "en": "`new ProcessBuilder(List.of(\"mvn\", \"-q\", \"test\", \"-Dtest=\" + safeTestName))` (validated name, no shell)",
          "zh": "`new ProcessBuilder(List.of(\"mvn\", \"-q\", \"test\", \"-Dtest=\" + safeTestName))`（白名单校验且无 Shell）"
        },
        {
          "hu": "`Runtime.getRuntime().exec(\"sh -c mvn test \" + rawInput)`",
          "en": "`Runtime.getRuntime().exec(\"sh -c mvn test \" + rawInput)`",
          "zh": "`Runtime.getRuntime().exec(\"sh -c mvn test \" + rawInput)`"
        },
        {
          "hu": "`new ProcessBuilder(\"bash\", \"-c\", llmPrompt)`",
          "en": "`new ProcessBuilder(\"bash\", \"-c\", llmPrompt)`",
          "zh": "`new ProcessBuilder(\"bash\", \"-c\", llmPrompt)`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Shell-mentes `ProcessBuilder` + paraméter-allowlist + titokmentes `environment()` + `waitFor` timeout = teljes védelem.",
        "en": "Shell-free `ProcessBuilder` + arg allowlist + scrubbed env + timeout = rock-solid runner.",
        "zh": "无 Shell 的 `ProcessBuilder` 叠加参数白名单、环境脱敏与超时限制构成严密防线。"
      }
    }
  ]
};
