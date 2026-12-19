window.ACADEMY_LESSONS_PART1 = [
  {
    "id": "java-01",
    "num": 1,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Helló, Java 23 & Spring Boot 3.4!",
      "en": "Hello, Java 23 & Spring Boot 3.4!",
      "zh": "你好，Java 23 与 Spring Boot 3.4！"
    },
    "summary": {
      "hu": "Modern Java 23 szintaxis, `var` típuskövetkeztetés és tiszta `mvn test` munkafolyamat.",
      "en": "Modern Java 23 ergonomics, `var` inference, and the clean `mvn test` workflow.",
      "zh": "现代 Java 23 语法、`var` 局部类型推导与标准 `mvn test` 构建流程。"
    },
    "agenticNote": {
      "hu": "A `mvn -q test` gyors, determinisztikus fordítási és JUnit 5 visszacsatolást ad minden Java ágens-módosítás után.",
      "en": "`mvn -q test` gives Java coding agents deterministic compilation and JUnit 5 feedback after every edit.",
      "zh": "`mvn -q test` 在每次修改后为 Java 智能体提供确定的编译与 JUnit 5 验证反馈。"
    },
    "code": "public class Main {\n    public static void main(String[] args) {\n        var lang = \"Java 23\";\n        System.out.println(\"Hello from \" + lang + \" & Spring Boot 3.4!\");\n    }\n}",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "lang",
            "v": "\"Java 23\" (inferred String)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `var` statikus típuskövetkeztetést végez fordítási időben — a típus továbbra is szigorúan `String`!",
          "en": "`var` infers the static `String` type at compile time—never dynamic typing!",
          "zh": "`var` 在编译期静态推导为 `String`，依然保持强类型安全！"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "stdout",
            "v": "printed"
          }
        ],
        "out": [
          "Hello from Java 23 & Spring Boot 3.4!"
        ],
        "explain": {
          "hu": "A JVM 23 villámgyors JIT optimalizációval és virtuális szálakkal érkezik.",
          "en": "JVM 23 brings tiered JIT optimization and lightweight Virtual Threads.",
          "zh": "JVM 23 兼具分层 JIT 优化与轻量级虚拟线程。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "verify",
            "v": "mvn test"
          }
        ],
        "out": [
          "Hello from Java 23 & Spring Boot 3.4!"
        ],
        "explain": {
          "hu": "Minden lecke szabványos, modern Java 23-ra épül.",
          "en": "Every lesson uses clean, modern Java 23 idioms.",
          "zh": "全部课程均采用现代 Java 23 地道写法。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Dinamikus típussá teszi-e a változót a `var` kulcsszó Java 23-ban?",
        "en": "Does `var` make a variable dynamically typed in Java 23?",
        "zh": "Java 23 中的 `var` 会将变量变成动态类型吗？"
      },
      "opts": [
        {
          "hu": "Nem — a fordító fordítási időben kiszámolja a pontos statikus típust",
          "en": "No—the compiler infers the exact static type at compile time",
          "zh": "不会——编译器在编译期推导出精确的静态类型"
        },
        {
          "hu": "Igen, mint a JavaScript `let`",
          "en": "Yes, just like JavaScript `let`",
          "zh": "是的，和 JavaScript `let` 一样"
        },
        {
          "hu": "Csak számoknál működik",
          "en": "Works on numbers only",
          "zh": "仅支持数字"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `var` pusztán megszünteti a felesleges típus-ismétlést, a Java teljes statikus típusbiztonsága megmarad.",
        "en": "`var` removes redundant type repetition while keeping 100% static type checking.",
        "zh": "`var` 消除冗余类型重复声明，同时完整保留静态类型安全。"
      }
    }
  },
  {
    "id": "java-02",
    "num": 2,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "`Optional<T>`: `Optional.empty()` vs valódi `0°C`",
      "en": "`Optional<T>`: `Optional.empty()` vs Real `0°C`",
      "zh": "`Optional<T>`：精准区分 `Optional.empty()` 与 `0°C`"
    },
    "summary": {
      "hu": "A `NullPointerException` megelőzése típusos `Optional` visszatérési értékekkel.",
      "en": "Eliminate `NullPointerException` bugs with explicit `Optional<Integer>` return values.",
      "zh": "使用显式 `Optional<Integer>` 返回值从根源消除 `NullPointerException`。"
    },
    "agenticNote": {
      "hu": "Soha ne hívj ellenőrizetlen `.get()`-et `Optional`-ön, és ne használj vakon `.orElse(0)`-t fagyhullám-rangsorolás előtt!",
      "en": "Never call raw `.get()` on `Optional` or blindly `.orElse(0)` before ranking cold-snap sensors!",
      "zh": "切勿对 `Optional` 直接调用 `.get()`，排名之前也绝不要盲写 `.orElse(0)`！"
    },
    "code": "import java.util.Optional;\n\npublic class Main {\n    static String describe(String name, Optional<Integer> temp) {\n        return temp.map(t -> name + \": \" + t + \"C\").orElse(name + \": OFFLINE\");\n    }\n    public static void main(String[] args) {\n        System.out.println(describe(\"Hill\", Optional.of(0)));\n        System.out.println(describe(\"Lake\", Optional.empty()));\n    }\n}",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "pipeline",
            "v": "temp.map(...).orElse(...)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `.map()` csak akkor fut le, ha az érték jelen van (`0` esetén IGEN, `Optional.empty()` esetén NEM).",
          "en": "`.map()` runs only when present—yes for `Optional.of(0)`, skipped for `Optional.empty()`.",
          "zh": "`.map()` 仅在有值时执行：`Optional.of(0)` 会执行，`Optional.empty()` 则走 `orElse`。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "Hill",
            "v": "Optional[0] -> Hill: 0C"
          }
        ],
        "out": [
          "Hill: 0C"
        ],
        "explain": {
          "hu": "A `0°C` pontosan aktív mérésként jelenik meg!",
          "en": "`0°C` renders accurately as an active reading!",
          "zh": "`0°C` 精准显示为有效读数！"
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
          "hu": "Nulla `NullPointerException` kockázat!",
          "en": "Zero `NullPointerException` risk!",
          "zh": "彻底杜绝空指针风险！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi a különbség az `Optional.orElse(compute())` és `Optional.orElseGet(() -> compute())` között?",
        "en": "What is the difference between `Optional.orElse(compute())` and `Optional.orElseGet(() -> compute())`?",
        "zh": "`Optional.orElse(compute())` 与 `Optional.orElseGet(() -> compute())` 有什么区别？"
      },
      "opts": [
        {
          "hu": "Az `orElse(compute())` MINDIG lefuttatja a `compute()`-t még jelenlévő értéknél is; az `orElseGet` lusta!",
          "en": "`orElse(compute())` ALWAYS evaluates `compute()` even when present; `orElseGet` is lazy!",
          "zh": "`orElse(compute())` 无论是否有值都会立即求值，而 `orElseGet` 仅在为空时惰性执行！"
        },
        {
          "hu": "Nincs különbség",
          "en": "No difference",
          "zh": "没有区别"
        },
        {
          "hu": "Az `orElseGet` kivételt dob",
          "en": "`orElseGet` always throws",
          "zh": "`orElseGet` 会抛异常"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Drága hálózati, DB vagy LLM fallbacknél MINDIG `orElseGet(...)`-et használj!",
        "en": "Always use `orElseGet(...)` whenever the fallback involves computation, DB, or LLM calls!",
        "zh": "只要回退逻辑涉及计算、数据库或 LLM 调用，务必使用 `orElseGet(...)`！"
      }
    }
  },
  {
    "id": "java-03",
    "num": 3,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Java `record` típusok és kompakt konstruktorok",
      "en": "Java `record` Types & Compact Constructors",
      "zh": "Java `record` 记录类与紧凑构造函数"
    },
    "summary": {
      "hu": "Megváltoztathatatlan adatobjektumok beépített invariáns-validációval.",
      "en": "Immutable data carriers with built-in compact constructor validation.",
      "zh": "自带不可变性与紧凑构造校验的现代数据载体。"
    },
    "agenticNote": {
      "hu": "A Spring Boot 3.4 Jackson + Spring AI `.entity(MyRecord.class)` natívan támogatja a Java `record`-okat nulla Lombok nélkül!",
      "en": "Spring Boot 3.4 Jackson and Spring AI `.entity(MyRecord.class)` support Java `record`s natively with zero Lombok!",
      "zh": "Spring Boot 3.4 Jackson 与 Spring AI `.entity(MyRecord.class)` 原生支持 Java `record`，无需 Lombok！"
    },
    "code": "import java.util.Objects;\nimport java.util.Optional;\n\npublic record Station(String name, Optional<Integer> temp) {\n    public Station {\n        Objects.requireNonNull(name, \"name required\");\n        Objects.requireNonNull(temp, \"temp Optional required\");\n    }\n    public static void main(String[] args) {\n        var s = new Station(\"Park\", Optional.of(-2));\n        System.out.println(s);\n    }\n}",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "record",
            "v": "final fields + equals/hashCode/toString"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `record` 1 sorban helyettesít 60 sor getter/equals/toString boilerplate-et.",
          "en": "A `record` replaces 60 lines of boilerplate getters, `equals`, `hashCode`, and `toString`.",
          "zh": "一行 `record` 替代 60 行 getter/`equals`/`hashCode`/`toString` 样板代码。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "compact ctor",
            "v": "validates invariants"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A kompakt konstruktor garantálja, hogy soha ne létezhessen `null` `Optional` mezővel példány!",
          "en": "The compact constructor guarantees no instance can ever hold a `null` `Optional`!",
          "zh": "紧凑构造函数保证任何实例都不会持有 `null` 的 `Optional`！"
        }
      },
      {
        "line": 10,
        "state": [
          {
            "k": "out",
            "v": "Station[name=Park, temp=Optional[-2]]"
          }
        ],
        "out": [
          "Station[name=Park, temp=Optional[-2]]"
        ],
        "explain": {
          "hu": "Tiszta, szálbiztos, immutable DTO.",
          "en": "Clean, thread-safe, immutable DTO.",
          "zh": "简洁、线程安全、不可变的现代 DTO。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Milyen metódusokat generál automatikusan a Java fordító egy `record` osztályhoz?",
        "en": "What does the Java compiler automatically generate for a `record`?",
        "zh": "Java 编译器会为 `record` 自动生成哪些成员？"
      },
      "opts": [
        {
          "hu": "`final` mezők, konstruktor, accessorok (`name()`), `equals()`, `hashCode()` és `toString()`",
          "en": "`final` fields, canonical constructor, accessors (`name()`), `equals()`, `hashCode()`, and `toString()`",
          "zh": "`final` 字段、全参构造、访问器（`name()`）、`equals()`、`hashCode()` 与 `toString()`"
        },
        {
          "hu": "Csak settereket",
          "en": "Only mutable setters",
          "zh": "只生成可变 setter"
        },
        {
          "hu": "SQL táblákat",
          "en": "SQL tables",
          "zh": "SQL 数据表"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `record` alapértelmezetten immutable, így biztonságosan megosztható virtuális szálak között.",
        "en": "Records are shallowly immutable, making them ideal to share across Virtual Threads.",
        "zh": "记录类天生不可变，非常适合在虚拟线程间安全共享。"
      }
    }
  },
  {
    "id": "java-04",
    "num": 4,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "`sealed interface` & kimerítő `switch` mintaillesztés",
      "en": "`sealed interface` & Exhaustive Pattern `switch`",
      "zh": "`sealed interface` 密封接口与穷举模式匹配 `switch`"
    },
    "summary": {
      "hu": "Algebrai adattípusok Java 21/23-ban: a fordító garantálja, hogy minden ágat kezeltél!",
      "en": "Algebraic data types in Java 21/23 where the compiler proves every branch is handled!",
      "zh": "Java 21/23 代数数据类型：由编译器强制校验 `switch` 覆盖所有子类型！"
    },
    "agenticNote": {
      "hu": "Modellezd az ágens-eredményt `sealed interface AgentOutcome permits ToolCall, FinalAnswer, BudgetExceeded`-del!",
      "en": "Model agent states as `sealed interface AgentOutcome permits ToolCall, FinalAnswer, BudgetExceeded`!",
      "zh": "用 `sealed interface` 建模智能体状态机，新增状态时编译器自动提醒所有处理点！"
    },
    "code": "sealed interface Outcome permits Ok, Err {}\nrecord Ok(String data) implements Outcome {}\nrecord Err(String reason) implements Outcome {}\n\npublic class Main {\n    static String render(Outcome o) {\n        return switch (o) {\n            case Ok(var d) -> \"OK:\" + d;\n            case Err(var r) -> \"ERR:\" + r;\n        };\n    }\n    public static void main(String[] args) {\n        System.out.println(render(new Ok(\"mcp-ready\")));\n    }\n}",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "sealed",
            "v": "closed set: Ok | Err"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `sealed` lezárja az implementálók körét, így nincs szükség hamis `default` ágra.",
          "en": "`sealed` closes the type hierarchy so the compiler verifies exhaustiveness with no `default`!",
          "zh": "`sealed` 封闭子类集合，无需易掩盖遗漏的 `default` 分支！"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "deconstruct",
            "v": "record pattern case Ok(var d)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Java 21+ record pattern egy lépésben típusellenőriz és kicsomagol.",
          "en": "Record patterns match type and deconstruct fields in one clean step.",
          "zh": "记录模式一步完成类型匹配与字段解构。"
        }
      },
      {
        "line": 12,
        "state": [
          {
            "k": "out",
            "v": "OK:mcp-ready"
          }
        ],
        "out": [
          "OK:mcp-ready"
        ],
        "explain": {
          "hu": "Ha később felveszel egy 3. altípust, a fordító minden érintett `switch`-re azonnal rászól!",
          "en": "Adding a 3rd subtype later immediately flags every `switch` that needs updating!",
          "zh": "日后新增第 3 个子类型时，编译器会立刻标出所有需同步修改的 `switch`！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért előnyös elhagyni a `default:` ágat egy `sealed interface` fölötti `switch` kifejezésben?",
        "en": "Why is omitting `default:` beneficial when switching over a `sealed interface`?",
        "zh": "对 `sealed interface` 做 `switch` 时为何建议省略 `default:` 分支？"
      },
      "opts": [
        {
          "hu": "Ha új `permits` altípust adsz hozzá később, a fordító azonnal hibát jelez minden frissítendő helyen",
          "en": "Adding a new permitted subtype later causes a compile error everywhere it isn't handled yet",
          "zh": "将来新增允许的子类型时，编译器会在所有未处理位置立即报错提醒"
        },
        {
          "hu": "Gyorsítja a memóriakezelést",
          "en": "Speeds up GC",
          "zh": "加快 GC"
        },
        {
          "hu": "A `default` tilos Java 23-ban",
          "en": "`default` was removed in Java 23",
          "zh": "Java 23 移除了 `default`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A kimerítő fordítási ellenőrzés az egyik legnagyobb modern Java biztonsági ugrás.",
        "en": "Exhaustive compile-time switching prevents silent unhandled-case bugs across large codebases.",
        "zh": "编译期穷举检查有效防止大型代码库中新增状态被静默吞掉。"
      }
    }
  },
  {
    "id": "java-05",
    "num": 5,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Megváltoztathatatlan gyűjtemények (`List.of`, `Map.of`, `Set.of`)",
      "en": "Immutable Collections (`List.of`, `Map.of`, `Set.of`)",
      "zh": "不可变集合工厂（`List.of`、`Map.of`、`Set.of`）"
    },
    "summary": {
      "hu": "Tömör, `null`-tiltó és szálbiztos gyűjtemény-gyárak.",
      "en": "Concise, null-rejecting, thread-safe collection factories in modern Java.",
      "zh": "简洁、拒绝 `null` 且天然线程安全的现代不可变集合工厂。"
    },
    "agenticNote": {
      "hu": "Az engedélyezett MCP eszközök listáját `Set.of(\"read_file\", \"run_tests\")`-ban tárold — megváltoztathatatlan és O(1) gyors!",
      "en": "Store MCP tool allowlists in `Set.of(...)`—tamper-proof, null-free, and O(1) lookup!",
      "zh": "将 MCP 工具白名单存入 `Set.of(...)`——不可篡改、杜绝 `null` 且 O(1) 极速校验！"
    },
    "code": "import java.util.Map;\nimport java.util.Set;\n\npublic class Main {\n    public static void main(String[] args) {\n        var allowed = Set.of(\"read_file\", \"run_tests\");\n        var temps = Map.of(\"Hill\", 0, \"Park\", -2);\n        System.out.println(\"allowed=\" + allowed.contains(\"read_file\") + \" hill=\" + temps.get(\"Hill\"));\n    }\n}",
    "steps": [
      {
        "line": 5,
        "state": [
          {
            "k": "Set.of",
            "v": "unmodifiable + rejects null"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `Set.of` azonnal `UnsupportedOperationException`-t dob bármilyen módosítási kísérletre.",
          "en": "`Set.of` throws `UnsupportedOperationException` on mutation and rejects `null` entries.",
          "zh": "`Set.of` 禁止运行期修改且拒绝 `null` 元素。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "Map.of",
            "v": "Hill=0, Park=-2"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `temps.get(\"Lake\")` hiányzó kulcsnál `null`-t ad, ezért érdemes `Optional.ofNullable(temps.get(k))`-ba tenni!",
          "en": "Wrap `Map.get` in `Optional.ofNullable(temps.get(k))` to distinguish `0` from missing!",
          "zh": "将 `Map.get` 包装为 `Optional.ofNullable(temps.get(k))` 即可精准区分 `0` 与缺失键！"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "out",
            "v": "allowed=true hill=0"
          }
        ],
        "out": [
          "allowed=true hill=0"
        ],
        "explain": {
          "hu": "Kompakt memóriahasználat és 100% szálbiztonság.",
          "en": "Compact memory footprint and 100% thread safety.",
          "zh": "紧凑内存布局与 100% 线程安全。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi történik, ha `List.of(\"a\", null)`-t hívsz Java-ban?",
        "en": "What happens when you call `List.of(\"a\", null)` in Java?",
        "zh": "在 Java 中调用 `List.of(\"a\", null)` 会发生什么？"
      },
      "opts": [
        {
          "hu": "Azonnal `NullPointerException`-t dob, mert a gyári immutable gyűjtemények tiltják a `null`-t",
          "en": "Immediately throws `NullPointerException` because immutable factory collections forbid `null`",
          "zh": "立即抛出 `NullPointerException`，因为不可变工厂集合禁止存放 `null`"
        },
        {
          "hu": "Üres stringgé alakítja",
          "en": "Converts it to empty string",
          "zh": "转成空字符串"
        },
        {
          "hu": "Csendben átugorja",
          "en": "Silently drops it",
          "zh": "静默忽略"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A korai `null` elutasítás megelőzi a később felbukkanó rejtélyes `NullPointerException`-öket.",
        "en": "Fail-fast null rejection prevents mysterious downstream `NullPointerException` crashes.",
        "zh": "前置拒绝 `null` 避免下游出现难以追踪的空指针崩溃。"
      }
    }
  },
  {
    "id": "java-06",
    "num": 6,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Text Blocks (`\"\"\"`) és biztonságos formázás",
      "en": "Text Blocks (`\"\"\"`) & `.formatted(...)`",
      "zh": "文本块 (`\"\"\"`) 与 `.formatted(...)`"
    },
    "summary": {
      "hu": "Többsoros JSON, SQL és AI rendszerpromptok tiszta, escape-mentes írása.",
      "en": "Clean multi-line JSON, SQL, and AI system prompts without backslash clutter.",
      "zh": "免转义编写多行 JSON、SQL 与 AI 系统提示词。"
    },
    "agenticNote": {
      "hu": "A Java Text Blocks tisztán tartják a Spring AI prompt sablonokat és a JUnit 5 JSON teszt-fixture-öket!",
      "en": "Text Blocks keep Spring AI prompt templates and JUnit 5 JSON fixtures crystal clear!",
      "zh": "文本块让 Spring AI 提示词模板与 JUnit 5 JSON 测试用例极其清爽！"
    },
    "code": "public class Main {\n    public static void main(String[] args) {\n        String json = \"\"\"\n                {\"station\": \"%s\", \"temp\": %d}\n                \"\"\".formatted(\"Park\", -2).trim();\n        System.out.println(json);\n    }\n}",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "Text Block",
            "v": "\"\"\" ... \"\"\""
          }
        ],
        "out": [],
        "explain": {
          "hu": "A záró `\"\"\"` pozíciója automatikusan levágja a közös vezető behúzást!",
          "en": "The closing `\"\"\"` automatically strips incidental leading indentation!",
          "zh": "结束 `\"\"\"` 位置会自动剥离公共缩进空白！"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "formatted",
            "v": "Park, -2"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `.formatted(...)` a modern példánymetódus-változata a `String.format`-nak.",
          "en": "`.formatted(...)` is the clean modern instance method equivalent of `String.format`.",
          "zh": "`.formatted(...)` 是更流畅的现代实例格式化方法。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "out",
            "v": "{\"station\": \"Park\", \"temp\": -2}"
          }
        ],
        "out": [
          "{\"station\": \"Park\", \"temp\": -2}"
        ],
        "explain": {
          "hu": "Éles JSON-hoz természetesen mindig Jackson `ObjectMapper`-t használj escape-biztonságért!",
          "en": "For production JSON with untrusted values, always serialize via Jackson `ObjectMapper`!",
          "zh": "生产环境含外部输入时务必通过 Jackson `ObjectMapper` 序列化防注入！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes Jackson `ObjectMapper`-t használni Text Block `.formatted(...)` helyett felhasználói JSON bemeneteknél?",
        "en": "Why use Jackson `ObjectMapper` instead of Text Block `.formatted(...)` when serializing untrusted text?",
        "zh": "序列化不可信外部文本时为何要用 Jackson `ObjectMapper` 而非文本块 `.formatted(...)`？"
      },
      "opts": [
        {
          "hu": "A Jackson automatikusan és biztonságosan escape-eli az idézőjeleket, sortöréseket és vezérlőkaraktereket (JSON injection ellen)",
          "en": "Jackson properly escapes quotes, newlines, and control characters, preventing JSON injection",
          "zh": "Jackson 自动安全转义引号、换行和控制字符，防范 JSON 注入"
        },
        {
          "hu": "A Text Block nem támogatja a számokat",
          "en": "Text Blocks don't support numbers",
          "zh": "文本块不支持数字"
        },
        {
          "hu": "A Jackson csak XML-t tud",
          "en": "Jackson only outputs XML",
          "zh": "Jackson 只输出 XML"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Statikus teszt-fixture-ökhöz szuper a Text Block, dinamikus JSON-hoz mindig `ObjectMapper` kell!",
        "en": "Use Text Blocks for static fixtures and prompts; always use Jackson for dynamic JSON payloads!",
        "zh": "静态样例与提示词用文本块，动态 JSON 载荷一律走 Jackson！"
      }
    }
  },
  {
    "id": "java-07",
    "num": 7,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Try-with-resources (`AutoCloseable`) & tiszta kivételek",
      "en": "Try-with-Resources (`AutoCloseable`) & Clean Errors",
      "zh": "Try-with-Resources 自动资源释放与异常处理"
    },
    "summary": {
      "hu": "Automatikus erőforrás-lezárás fájlokon, `ExecutorService`-en és HTTP streameken.",
      "en": "Guaranteed closure of files, Java 19+ `ExecutorService`, and HTTP streams.",
      "zh": "确保文件、Java 19+ `ExecutorService` 与 HTTP 流自动安全关闭。"
    },
    "agenticNote": {
      "hu": "Java 19 óta az `ExecutorService` implementálja az `AutoCloseable`-t — `try (var exec = Executors.newVirtualThreadPerTaskExecutor())` automatikusan megvár minden szálat!",
      "en": "Since Java 19, `ExecutorService` is `AutoCloseable`—`try (var exec = ...)` auto-joins every task!",
      "zh": "自 Java 19 起 `ExecutorService` 实现 `AutoCloseable`，`try` 块结束自动等待全部任务完成！"
    },
    "code": "import java.io.StringReader;\nimport java.io.BufferedReader;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        try (var br = new BufferedReader(new StringReader(\"Hill,-7\\nPark,-2\"))) {\n            System.out.println(\"First line: \" + br.readLine());\n        }\n    }\n}",
    "steps": [
      {
        "line": 5,
        "state": [
          {
            "k": "try-with-resources",
            "v": "AutoCloseable"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `try (...)` blokk kilépéskor minden erőforráson garantáltan meghívja a `.close()`-t.",
          "en": "`try (...)` invokes `.close()` deterministically even if an exception is thrown.",
          "zh": "`try (...)` 无论正常或异常退出都保证调用 `.close()`。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "read",
            "v": "\"Hill,-7\""
          }
        ],
        "out": [
          "First line: Hill,-7"
        ],
        "explain": {
          "hu": "Ha a `.close()` is dobna kivételt, az `addSuppressed`-ként megőrződik — nem vész el az eredeti ok!",
          "en": "Close errors attach as suppressed exceptions without masking the primary error!",
          "zh": "关闭异常会被记录为被抑制异常，绝不掩盖原始错误！"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "closed",
            "v": "br.close() called"
          }
        ],
        "out": [
          "First line: Hill,-7"
        ],
        "explain": {
          "hu": "Nulla fájlleíró- vagy kapcsolat-szivárgás.",
          "en": "Zero file-descriptor or socket leaks.",
          "zh": "零文件描述符与连接泄漏。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit csinál automatikusan a `try (var exec = Executors.newVirtualThreadPerTaskExecutor()) { ... }` blokk kilépéskor?",
        "en": "What happens automatically when exiting `try (var exec = Executors.newVirtualThreadPerTaskExecutor())`?",
        "zh": "离开 `try (var exec = Executors.newVirtualThreadPerTaskExecutor())` 代码块时会自动发生什么？"
      },
      "opts": [
        {
          "hu": "Meghívja `exec.close()`-t, ami lezárja az új beküldést és megvárja az összes elindított virtuális szál befejezését",
          "en": "Calls `exec.close()`, shutting down submission and awaiting every spawned virtual thread",
          "zh": "自动调用 `exec.close()`，停止新任务提交并等待所有已启动虚拟线程完成"
        },
        {
          "hu": "Azonnal megszakít mindent bevárás nélkül",
          "en": "Kills tasks without waiting",
          "zh": "不等待直接强杀"
        },
        {
          "hu": "Semmit",
          "en": "Nothing",
          "zh": "什么也不做"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ez ad tiszta strukturált élettartamot a Java 21/23 párhuzamos feladatoknak.",
        "en": "Gives Java 21/23 concurrent tasks clean, scoped lifetime guarantees.",
        "zh": "为 Java 21/23 并发任务提供清晰的作用域生命周期保障。"
      }
    }
  },
  {
    "id": "java-08",
    "num": 8,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Modern `java.time`: `Instant`, `Duration` & `Clock`",
      "en": "Modern `java.time`: `Instant`, `Duration` & `Clock`",
      "zh": "现代 `java.time`：`Instant`、`Duration` 与可测 `Clock`"
    },
    "summary": {
      "hu": "Időzóna-biztos UTC időbélyegek és injektálható `Clock` unit tesztekhez.",
      "en": "Timezone-safe UTC instants and DI-injectable `Clock` for deterministic tests.",
      "zh": "时区安全的 UTC 时间戳与支持依赖注入测试的 `Clock`。"
    },
    "agenticNote": {
      "hu": "Soha ne használd a régi `java.util.Date`-et — mindig `Instant` + Spring DI `Clock` bean-t használj!",
      "en": "Ban legacy `java.util.Date`—always inject `java.time.Clock` in Spring beans for instant unit testing!",
      "zh": "全面弃用旧 `java.util.Date`，在 Spring Bean 中注入 `java.time.Clock` 实现毫秒级时间测试！"
    },
    "code": "import java.time.Clock;\nimport java.time.Duration;\nimport java.time.Instant;\n\npublic class Main {\n    public static void main(String[] args) {\n        Clock clock = Clock.systemUTC();\n        Instant now = clock.instant();\n        Instant deadline = now.plus(Duration.ofSeconds(30));\n        System.out.println(\"now=\" + now + \" valid=\" + deadline.isAfter(now));\n    }\n}",
    "steps": [
      {
        "line": 6,
        "state": [
          {
            "k": "Clock",
            "v": "Clock.systemUTC() (mockable)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "JUnit 5 tesztben `Clock.fixed(...)` adható be — nincs `Thread.sleep`!",
          "en": "JUnit 5 tests inject `Clock.fixed(...)` for zero-sleep deterministic tests!",
          "zh": "JUnit 5 中注入 `Clock.fixed(...)` 即可实现零等待确定性测试！"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "immutable",
            "v": "Instant.plus returns new value"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `java.time` minden típusa 100%-ban immutable és szálbiztos.",
          "en": "Every `java.time` type is completely immutable and thread-safe.",
          "zh": "`java.time` 全部类型均为不可变且天生线程安全。"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "latency",
            "v": "System.nanoTime() for durations"
          }
        ],
        "out": [
          "now=2026-12-19T17:35:00Z valid=true"
        ],
        "explain": {
          "hu": "Eltelt idő méréséhez pedig mindig monoton `System.nanoTime()` használandó.",
          "en": "For elapsed latency measurements, always use monotonic `System.nanoTime()`.",
          "zh": "测量耗时延迟则统一使用单调时钟 `System.nanoTime()`。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes `java.time.Clock`-ot injektálni Spring szolgáltatásokba `Instant.now()` helyett?",
        "en": "Why inject `java.time.Clock` into Spring services instead of calling static `Instant.now()`?",
        "zh": "为什么要在 Spring 服务中注入 `java.time.Clock` 而不是直接调用 `Instant.now()`？"
      },
      "opts": [
        {
          "hu": "Unit tesztekben `Clock.fixed(...)`-szel determinisztikusan ellenőrizhetők a lejáratok és időablakok",
          "en": "Unit tests can pass `Clock.fixed(...)` to verify expiries and time windows deterministically",
          "zh": "单元测试可注入 `Clock.fixed(...)` 确定性验证过期与时间窗口逻辑"
        },
        {
          "hu": "Mert `Instant.now()` nem működik Java 23-ban",
          "en": "`Instant.now()` was removed in Java 23",
          "zh": "Java 23 移除了 `Instant.now()`"
        },
        {
          "hu": "Mert gyorsabb a hálózat",
          "en": "Makes HTTP faster",
          "zh": "让网络更快"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A tiszta függőséginjektálás megszünteti az időfüggő flakey teszteket.",
        "en": "Injecting `Clock` eliminates flaky time-dependent tests completely.",
        "zh": "注入 `Clock` 彻底消除不稳定的时间相关测试。"
      }
    }
  },
  {
    "id": "java-09",
    "num": 9,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "`java.nio.file.Path` és path-traversal védelem",
      "en": "`java.nio.file.Path` & Sandbox Containment",
      "zh": "`java.nio.file.Path` 与路径穿越防护"
    },
    "summary": {
      "hu": "`.toAbsolutePath().normalize()` és komponens-szintű `.startsWith(root)` ellenőrzés.",
      "en": "Normalize paths cleanly and enforce component-wise `.startsWith(root)` containment.",
      "zh": "规范化路径并通过组件级 `Path.startsWith(root)` 守住沙箱边界。"
    },
    "agenticNote": {
      "hu": "A Java `Path.startsWith(Path)` KOMPONENSENKÉNT hasonlít (nem string-prefixként!), így `/workspace2` sosem csúszik át `/workspace`-en!",
      "en": "Java's `Path.startsWith(Path)` compares path components—so `/workspace2` can NEVER bypass `/workspace`!",
      "zh": "Java 的 `Path.startsWith(Path)` 按路径组件比对，`/workspace2` 绝无法绕过 `/workspace`！"
    },
    "code": "import java.nio.file.Path;\n\npublic class Main {\n    public static void main(String[] args) {\n        Path root = Path.of(\"/workspace\").toAbsolutePath().normalize();\n        Path ok = root.resolve(\"Main.java\").normalize();\n        Path bad = root.resolve(\"../etc/passwd\").normalize();\n        System.out.println(\"ok=\" + ok.startsWith(root) + \" bad=\" + bad.startsWith(root));\n    }\n}",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "root",
            "v": "normalized Path"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `.normalize()` feloldja a `.` és `..` szegmenseket (létező fájlnál `.toRealPath()` a symlinkeket is!).",
          "en": "`.normalize()` resolves `..` segments (and `.toRealPath()` resolves symlinks on existing files!).",
          "zh": "`.normalize()` 消除 `..`（已存在文件用 `.toRealPath()` 同时解析符号链接）。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "bad",
            "v": "/etc/passwd -> outside root"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `bad.startsWith(root)` komponens-alapon azonnal `false`-t ad.",
          "en": "`bad.startsWith(root)` cleanly returns `false`.",
          "zh": "`bad.startsWith(root)` 立刻返回 `false` 拦截逃逸。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "out",
            "v": "ok=true bad=false"
          }
        ],
        "out": [
          "ok=true bad=false"
        ],
        "explain": {
          "hu": "Kiváló beépített védelem Java MCP fájlolvasó eszközökhöz.",
          "en": "Clean built-in containment for Java MCP file tools.",
          "zh": "Java MCP 文件工具的原生边界防线。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miben jobb `targetPath.startsWith(rootPath)` (két `Path` objektumon), mint `targetStr.startsWith(rootStr)`?",
        "en": "Why is `targetPath.startsWith(rootPath)` on `Path` objects safer than `String.startsWith`?",
        "zh": "为什么 `Path.startsWith(Path)` 比 `String.startsWith(String)` 更安全？"
      },
      "opts": [
        {
          "hu": "Könyvtár-komponensenként hasonlít, így `/workspace-secret` nem illeszkedik `/workspace`-re",
          "en": "It compares path components, so `/workspace-secret` never falsely matches `/workspace`",
          "zh": "按目录组件逐级比对，`/workspace-secret` 绝不会误匹配 `/workspace`"
        },
        {
          "hu": "Titkosítja a fájlnevet",
          "en": "Encrypts filenames",
          "zh": "加密文件名"
        },
        {
          "hu": "Csak Windows-on létezik",
          "en": "Windows only",
          "zh": "仅限 Windows"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Létező fájloknál egészítsd ki `.toRealPath()` hívással a szimbolikus linkek ellen is!",
        "en": "Pair with `.toRealPath()` on existing files to resolve symlinks safely too!",
        "zh": "对已存在文件再结合 `.toRealPath()` 即可连符号链接一并防住！"
      }
    }
  },
  {
    "id": "java-10",
    "num": 10,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Generikusok és korlátozott típusok (`<T extends Comparable<T>>`)",
      "en": "Generics & Bounded Type Parameters",
      "zh": "泛型与有界类型参数 (`<T extends Comparable<T>>`)"
    },
    "summary": {
      "hu": "Típusbiztos generikus metódusok és `PECS` (Producer Extends, Consumer Super) alapelv.",
      "en": "Type-safe generic utilities and the PECS (Producer Extends, Consumer Super) principle.",
      "zh": "类型安全泛型方法与 PECS（生产者 `extends`，消费者 `super`）原则。"
    },
    "agenticNote": {
      "hu": "A generikus `ToolEnvelope<T>` egységesítja a JSON válaszokat a Spring AI és MCP rétegek között.",
      "en": "Generic `ToolEnvelope<T>` records standardize JSON payloads across Spring AI and MCP tools.",
      "zh": "泛型 `ToolEnvelope<T>` 记录统一 Spring AI 与 MCP 工具响应结构。"
    },
    "code": "import java.util.List;\nimport java.util.Optional;\n\npublic class Main {\n    static <T extends Comparable<T>> Optional<T> maxOf(List<T> items) {\n        return items.stream().max(Comparable::compareTo);\n    }\n    public static void main(String[] args) {\n        System.out.println(maxOf(List.of(-7, -2, 0)));\n    }\n}",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "bound",
            "v": "T extends Comparable<T>"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A felső korlát garantálja, hogy `T` elemek összehasonlíthatók fordítási időben.",
          "en": "The upper bound guarantees `T` elements are comparable at compile time.",
          "zh": "类型上界在编译期确保 `T` 可比较大小。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "empty_safe",
            "v": "returns Optional.empty()"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Üres listánál nem dob kivételt, hanem `Optional.empty()`-t ad vissza.",
          "en": "Empty input cleanly yields `Optional.empty()` with no exception.",
          "zh": "空列表安全返回 `Optional.empty()`，绝不抛异常。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "out",
            "v": "Optional[0]"
          }
        ],
        "out": [
          "Optional[0]"
        ],
        "explain": {
          "hu": "A `0` pontosan megmarad az `Optional[0]` csomagolásban.",
          "en": "`0` stays cleanly wrapped inside `Optional[0]`.",
          "zh": "`0` 准确包裹在 `Optional[0]` 中返回。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit jelent a híres Java generikus PECS szabály?",
        "en": "What does the famous Java generics PECS rule stand for?",
        "zh": "Java 泛型中著名的 PECS 原则代表什么？"
      },
      "opts": [
        {
          "hu": "Producer `extends`, Consumer `super` (olvasáshoz `? extends T`, íráshoz `? super T`)",
          "en": "Producer `extends`, Consumer `super` (`? extends T` for reading, `? super T` for writing)",
          "zh": "Producer `extends`, Consumer `super`（只读用 `? extends T`，写入用 `? super T`）"
        },
        {
          "hu": "Private Enum Class Static",
          "en": "Private Enum Class Static",
          "zh": "Private Enum Class Static"
        },
        {
          "hu": "Parallel Execution Core System",
          "en": "Parallel Execution Core System",
          "zh": "并行核心系统"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Joshua Bloch *Effective Java* egyik legfontosabb API-tervezési szabálya.",
        "en": "One of Joshua Bloch's cornerstone *Effective Java* API design rules.",
        "zh": "源自《Effective Java》的经典泛型 API 设计准则。"
      }
    }
  },
  {
    "id": "java-11",
    "num": 11,
    "track": "streams",
    "tier": "free",
    "title": {
      "hu": "Java Streams API: `filter`, `map` és `.toList()`",
      "en": "Streams API: `filter`, `map` & `.toList()`",
      "zh": "Java Streams API：`filter`、`map` 与 `.toList()`"
    },
    "summary": {
      "hu": "Lusta adatcsővezetékek és Java 16+ megváltoztathatatlan `.toList()` záróművelet.",
      "en": "Lazy declarative pipelines ending cleanly in unmodifiable `.toList()`.",
      "zh": "惰性声明式数据流与 Java 16+ 不可变 `.toList()` 终端操作。"
    },
    "agenticNote": {
      "hu": "A `Stream.toList()` rövidebb és biztonságosabb a régi `Collectors.toList()`-nél, mert megváltoztathatatlan listát ad vissza!",
      "en": "`Stream.toList()` is shorter and safer than `Collectors.toList()` because it returns an unmodifiable list!",
      "zh": "`Stream.toList()` 比旧版 `Collectors.toList()` 更简洁安全，直接返回不可变列表！"
    },
    "code": "import java.util.List;\nimport java.util.Optional;\n\npublic class Main {\n    public static void main(String[] args) {\n        var raw = List.of(Optional.of(14), Optional.<Integer>empty(), Optional.of(-3), Optional.of(0));\n        var freezing = raw.stream().flatMap(Optional::stream).filter(t -> t <= 0).toList();\n        System.out.println(\"freezing=\" + freezing);\n    }\n}",
    "steps": [
      {
        "line": 6,
        "state": [
          {
            "k": "idiom",
            "v": "flatMap(Optional::stream)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `.flatMap(Optional::stream)` a legtisztább Java idióma az `Optional.empty()` elemek kiszűrésére!",
          "en": "`.flatMap(Optional::stream)` is Java's cleanest idiom to unwrap present values and drop `empty()`!",
          "zh": "`.flatMap(Optional::stream)` 是过滤 `Optional.empty()` 并解包值的最地道 Java 写法！"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "filter",
            "v": "t <= 0 (keeps 0!)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `0°C` megmarad, az üres szenzor eltűnik.",
          "en": "`0°C` stays while `Optional.empty()` disappears cleanly.",
          "zh": "`0°C` 完整保留，空读数被干净过滤。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "out",
            "v": "[-3, 0]"
          }
        ],
        "out": [
          "freezing=[-3, 0]"
        ],
        "explain": {
          "hu": "Egyetlen olvasható, mellékhatásmentes csővezeték.",
          "en": "One crisp, side-effect-free pipeline.",
          "zh": "一条清晰无副作用的现代流式管道。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit csinál a `.flatMap(Optional::stream)` egy `Stream<Optional<T>>` adatfolyamon?",
        "en": "What does `.flatMap(Optional::stream)` do on a `Stream<Optional<T>>`?",
        "zh": "在 `Stream<Optional<T>>` 上执行 `.flatMap(Optional::stream)` 有何效果？"
      },
      "opts": [
        {
          "hu": "Kiszűri az `Optional.empty()` elemeket és kicsomagolja a jelen lévő értékeket `Stream<T>`-vé",
          "en": "Drops every `Optional.empty()` and unwraps present values into a clean `Stream<T>`",
          "zh": "自动过滤掉所有 `Optional.empty()` 并将有值元素解包为 `Stream<T>`"
        },
        {
          "hu": "Kivételt dob az első üres elemnél",
          "en": "Throws on the first empty element",
          "zh": "遇到首个空元素即抛异常"
        },
        {
          "hu": "Null-lal helyettesíti az üres elemeket",
          "en": "Replaces empties with `null`",
          "zh": "把空元素替换成 `null`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Elkerüli a kétszeres `.filter(Optional::isPresent).map(Optional::get)` boilerplate-et!",
        "en": "Eliminates clunky `.filter(Optional::isPresent).map(Optional::get)` chains!",
        "zh": "告别繁琐的 `.filter(isPresent).map(get)` 写法！"
      }
    }
  },
  {
    "id": "java-12",
    "num": 12,
    "track": "streams",
    "tier": "free",
    "title": {
      "hu": "Java `Collectors`: `groupingBy`, `counting` & `toMap`",
      "en": "Collectors: `groupingBy`, `counting` & Safe `toMap`",
      "zh": "收集器：`groupingBy`、`counting` 与安全 `toMap`"
    },
    "summary": {
      "hu": "Gyakoriság-számlálás és kulcs-ütközés védelem `Collectors.toMap` merge függvénnyel.",
      "en": "Frequency histograms and collision-safe `Collectors.toMap` merge functions.",
      "zh": "分组计数与带冲突合并策略的安全 `Collectors.toMap`。"
    },
    "agenticNote": {
      "hu": "A 2-argumentumos `Collectors.toMap` `IllegalStateException`-t dob duplikált kulcsnál — mindig adj meg merge függvényt `(a, b) -> b`!",
      "en": "2-arg `Collectors.toMap` throws on duplicate keys—always supply a merge function `(a, b) -> b`!",
      "zh": "双参 `Collectors.toMap` 遇到重复键会直接抛异常——务必提供合并函数 `(a, b) -> b`！"
    },
    "code": "import java.util.List;\nimport java.util.function.Function;\nimport java.util.stream.Collectors;\n\npublic class Main {\n    public static void main(String[] args) {\n        var logs = List.of(\"ok\", \"ok\", \"retry\", \"ok\");\n        var counts = logs.stream().collect(Collectors.groupingBy(Function.identity(), Collectors.counting()));\n        System.out.println(counts);\n    }\n}",
    "steps": [
      {
        "line": 7,
        "state": [
          {
            "k": "collector",
            "v": "groupingBy + counting"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Egyetlen bejárással összegzi az összes ágens-esemény gyakoriságát.",
          "en": "Single-pass frequency tally for agent telemetry.",
          "zh": "单遍流式汇总智能体事件频次。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "counts",
            "v": "{ok=3, retry=1}"
          }
        ],
        "out": [
          "{ok=3, retry=1}"
        ],
        "explain": {
          "hu": "Tiszta, deklaratív aggregáció manuális `Map.merge` ciklusok nélkül.",
          "en": "Declarative aggregation without manual map mutation loops.",
          "zh": "声明式聚合，告别手写可变 Map 循环。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "tip",
            "v": "use toUnmodifiableMap for constants"
          }
        ],
        "out": [
          "{ok=3, retry=1}"
        ],
        "explain": {
          "hu": "Megváltoztathatatlan eredményhez használd a `Collectors.toUnmodifiableMap`-et.",
          "en": "Use `Collectors.toUnmodifiableMap` when returning immutable lookup tables.",
          "zh": "返回只读查询表时优先使用 `Collectors.toUnmodifiableMap`。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi történik a `Collectors.toMap(Station::name, Station::temp)` hívással, ha két azonos nevű állomás érkezik?",
        "en": "What happens if `Collectors.toMap(Station::name, Station::temp)` encounters two duplicate station names?",
        "zh": "如果 `Collectors.toMap(Station::name, Station::temp)` 遇到重复站点名会怎样？"
      },
      "opts": [
        {
          "hu": "`IllegalStateException: Duplicate key` kivételt dob — adj meg 3. merge függvényt pl. `(a, b) -> b`!",
          "en": "Throws `IllegalStateException: Duplicate key`—add a 3rd merge function like `(a, b) -> b`!",
          "zh": "抛出 `IllegalStateException: Duplicate key`——必须提供第 3 个冲突合并函数如 `(a, b) -> b`！"
        },
        {
          "hu": "Automatikusan összefűzi őket",
          "en": "Auto-concatenates them",
          "zh": "自动拼接"
        },
        {
          "hu": "Csendben eldobja az egyiket",
          "en": "Silently drops one",
          "zh": "静默丢弃一个"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Külső API/szenzor adatoknál mindig számíts duplikált kulcsokra merge függvénnyel.",
        "en": "Always supply a merge resolver when collecting untrusted external data into maps.",
        "zh": "收集外部数据源时务必显式定义重复键解决策略。"
      }
    }
  },
  {
    "id": "java-13",
    "num": 13,
    "track": "streams",
    "tier": "free",
    "title": {
      "hu": "Komparátorok (`Comparator.comparingInt` & `thenComparing`)",
      "en": "Comparators & Deterministic Tie-Breaking",
      "zh": "比较器链 (`Comparator`) 与确定性平局处理"
    },
    "summary": {
      "hu": "Típusos, túlcsordulás-mentes rendezés `Comparator.comparingInt().reversed().thenComparing()`-gel.",
      "en": "Overflow-safe ranking with `Comparator.comparingInt().reversed().thenComparing()`.",
      "zh": "避免减法溢出的类型安全多级排序链。"
    },
    "agenticNote": {
      "hu": "Soha ne írj `(a, b) -> a.temp() - b.temp()` kivonásos komparátort (integer overflow bug!) — mindig `Comparator.comparingInt`-et használj!",
      "en": "Never write subtraction comparators `(a, b) -> a - b` (overflow bug!)—always use `Comparator.comparingInt`!",
      "zh": "切勿写相减比较器 `(a, b) -> a - b`（有整数溢出漏洞），一律使用 `Comparator.comparingInt`！"
    },
    "code": "import java.util.Comparator;\nimport java.util.List;\n\nrecord Active(String name, int temp) {}\n\npublic class Main {\n    public static void main(String[] args) {\n        var list = List.of(new Active(\"Park\", 18), new Active(\"Hill\", 18), new Active(\"Lake\", 12));\n        var ranked = list.stream()\n                .sorted(Comparator.comparingInt(Active::temp).reversed().thenComparing(Active::name))\n                .toList();\n        System.out.println(\"Winner: \" + ranked.getFirst());\n    }\n}",
    "steps": [
      {
        "line": 9,
        "state": [
          {
            "k": "comparator",
            "v": "temp desc, then name asc"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `comparingInt` primitív `int`-en hasonlít össze boxing nélkül!",
          "en": "`comparingInt` avoids `Integer` boxing overhead completely!",
          "zh": "`comparingInt` 直接比较原生 `int`，零装箱开销！"
        }
      },
      {
        "line": 11,
        "state": [
          {
            "k": "Java 21+",
            "v": "SequencedCollection.getFirst()"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Java 21 óta a `.getFirst()` tisztán kiváltja a `.get(0)`-t!",
          "en": "Java 21 `SequencedCollection.getFirst()` replaces `get(0)` cleanly!",
          "zh": "Java 21 新增的 `.getFirst()` 优雅取代 `.get(0)`！"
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
          "Winner: Active[name=Hill, temp=18]"
        ],
        "explain": {
          "hu": "Determinisztikus, túlcsordulás-biztos rendezés.",
          "en": "Deterministic, overflow-safe ranking.",
          "zh": "确定性且防溢出的多级排序。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért hibás a `(a, b) -> a - b` kivonásos komparátor Java-ban?",
        "en": "Why is `(a, b) -> a - b` a classic bug in Java comparators?",
        "zh": "为什么 Java 中 `(a, b) -> a - b` 是经典缺陷？"
      },
      "opts": [
        {
          "hu": "Nagy pozitív és nagy negatív `int` esetén túlcsordul (overflow) és rossz előjelet ad vissza!",
          "en": "Subtracting extreme positive and negative `int`s overflows and flips the comparison sign!",
          "zh": "极大正数与极小负数相减会发生整数溢出并反转比较符号！"
        },
        {
          "hu": "Mert a Java nem támogatja a kivonást lambdában",
          "en": "Lambdas forbid subtraction",
          "zh": "Lambda 不支持减法"
        },
        {
          "hu": "Mert `NullPointerException`-t dob",
          "en": "Throws NPE",
          "zh": "抛出空指针异常"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Mindig `Integer.compare(a, b)` vagy `Comparator.comparingInt(...)` használandó!",
        "en": "Always use `Integer.compare(a, b)` or `Comparator.comparingInt(...)`!",
        "zh": "一律使用 `Integer.compare(a, b)` 或 `Comparator.comparingInt(...)`！"
      }
    }
  },
  {
    "id": "java-14",
    "num": 14,
    "track": "streams",
    "tier": "free",
    "title": {
      "hu": "JSON feldolgozás Jackson-nal & `FAIL_ON_UNKNOWN_PROPERTIES`",
      "en": "Jackson JSON & Strict Schema Deserialization",
      "zh": "Jackson JSON 与严格未知字段拦截"
    },
    "summary": {
      "hu": "Java `record` + `Jdk8Module` (`Optional`) és hallucinált JSON mezők elutasítása.",
      "en": "Java `record` + `Optional` mapping with `DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES`.",
      "zh": "Java `record` 与 `Optional` 映射，配合严格模式拒绝未知字段。"
    },
    "agenticNote": {
      "hu": "A Spring Boot Jackson alapból `FAIL_ON_UNKNOWN_PROPERTIES = false`, de MCP tool-bemenetekhez kapcsold BE a szigorú validációért!",
      "en": "Enable `FAIL_ON_UNKNOWN_PROPERTIES` on your MCP tool `ObjectMapper` to reject hallucinated LLM fields!",
      "zh": "为 MCP 工具专用的 `ObjectMapper` 开启 `FAIL_ON_UNKNOWN_PROPERTIES`，立即拦截模型幻觉字段！"
    },
    "code": "import java.util.Optional;\n\nrecord StationDto(String name, Optional<Integer> tempC) {}\n\npublic class Main {\n    static String toJson(StationDto s) {\n        String t = s.tempC().map(String::valueOf).orElse(\"null\");\n        return \"{\\\"name\\\":\\\"%s\\\",\\\"tempC\\\":%s}\".formatted(s.name(), t);\n    }\n    public static void main(String[] args) {\n        System.out.println(toJson(new StationDto(\"Hill\", Optional.of(0))));\n        System.out.println(toJson(new StationDto(\"Lake\", Optional.empty())));\n    }\n}",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "record",
            "v": "Jackson native support"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `Jdk8Module` automatikusan `null`-ként szerializálja az `Optional.empty()`-t és `0`-ként az `Optional.of(0)`-t.",
          "en": "Jackson's `Jdk8Module` maps `Optional.empty()` to JSON `null` and `Optional.of(0)` to `0`.",
          "zh": "Jackson `Jdk8Module` 自动将 `Optional.empty()` 转为 JSON `null`，`Optional.of(0)` 保持 `0`。"
        }
      },
      {
        "line": 10,
        "state": [
          {
            "k": "Hill",
            "v": "{\"name\":\"Hill\",\"tempC\":0}"
          }
        ],
        "out": [
          "{\"name\":\"Hill\",\"tempC\":0}"
        ],
        "explain": {
          "hu": "A valódi 0°C pontosan megmarad.",
          "en": "Real `0°C` survives round-trip serialization.",
          "zh": "真实 0°C 读数在序列化往返中完好无损。"
        }
      },
      {
        "line": 11,
        "state": [
          {
            "k": "Lake",
            "v": "{\"name\":\"Lake\",\"tempC\":null}"
          }
        ],
        "out": [
          "{\"name\":\"Hill\",\"tempC\":0}",
          "{\"name\":\"Lake\",\"tempC\":null}"
        ],
        "explain": {
          "hu": "Az offline szenzor JSON `null` lesz a vezetéken.",
          "en": "Offline sensor remains explicit JSON `null`.",
          "zh": "离线传感器在网络上显式保持 `null`。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik Jackson opció biztosítja, hogy az LLM által kitalált ismeretlen JSON mezők hibát dobjanak?",
        "en": "Which Jackson feature rejects unknown JSON properties hallucinated by an LLM?",
        "zh": "哪项 Jackson 配置可拒绝大模型幻觉出的未知 JSON 属性？"
      },
      "opts": [
        {
          "hu": "`DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES` (true)",
          "en": "`DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES` enabled",
          "zh": "启用 `DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES`"
        },
        {
          "hu": "`SerializationFeature.INDENT_OUTPUT`",
          "en": "`SerializationFeature.INDENT_OUTPUT`",
          "zh": "`SerializationFeature.INDENT_OUTPUT`"
        },
        {
          "hu": "`JsonParser.Feature.ALLOW_COMMENTS`",
          "en": "`JsonParser.Feature.ALLOW_COMMENTS`",
          "zh": "`JsonParser.Feature.ALLOW_COMMENTS`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Szigorú bemenet-ellenőrzéssel a hibás eszköz-hívás még végrehajtás előtt visszafordul javításra.",
        "en": "Strict deserialization catches malformed tool arguments before business logic runs.",
        "zh": "严格反序列化在业务逻辑运行前就拦截非法工具入参。"
      }
    }
  },
  {
    "id": "java-15",
    "num": 15,
    "track": "streams",
    "tier": "free",
    "title": {
      "hu": "JUnit 5 tesztelés (`@Test` & `@ParameterizedTest`)",
      "en": "JUnit 5 Testing (`@Test` & `@ParameterizedTest`)",
      "zh": "JUnit 5 单元测试（`@Test` 与 `@ParameterizedTest`）"
    },
    "summary": {
      "hu": "Paraméterezett tesztek, `assertEquals` és villámgyors `mvn test` regressziós kapu.",
      "en": "Parameterized test matrices and fast `mvn test` regression gates.",
      "zh": "参数化测试矩阵与高速 `mvn test` 回归验证门禁。"
    },
    "agenticNote": {
      "hu": "A `mvn -q test` a Java & Spring ágensek elsődleges önjavító verifikációs orákuluma!",
      "en": "`mvn -q test` is the primary self-healing verification oracle for Java & Spring agents!",
      "zh": "`mvn -q test` 是 Java 与 Spring 自愈智能体的核心验证器！"
    },
    "code": "import java.util.List;\nimport java.util.Optional;\n\npublic class Main {\n    static Optional<Integer> warmest(List<Optional<Integer>> vals) {\n        return vals.stream().flatMap(Optional::stream).max(Integer::compareTo);\n    }\n    public static void main(String[] args) {\n        boolean t1 = warmest(List.of(Optional.of(0), Optional.of(-4), Optional.empty())).equals(Optional.of(0));\n        boolean t2 = warmest(List.of(Optional.empty())).isEmpty();\n        System.out.println(\"JUnit 5 assertions passed: \" + (t1 && t2));\n    }\n}",
    "steps": [
      {
        "line": 5,
        "state": [
          {
            "k": "warmest",
            "v": "flatMap(Optional::stream).max(...)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `.max(...)` automatikusan `Optional.empty()`-t ad vissza üres streamből!",
          "en": "`.max(...)` naturally returns `Optional.empty()` on an empty stream!",
          "zh": "`.max(...)` 在空流上自然返回 `Optional.empty()`！"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "case 1",
            "v": "[0, -4, empty] -> Optional[0]"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `0°C` pontosan nyer a `-4°C` ellen, és az üres nem zavarja.",
          "en": "`0°C` accurately beats `-4°C` while ignoring `empty()`.",
          "zh": "`0°C` 胜过 `-4°C` 且忽略离线读数。"
        }
      },
      {
        "line": 10,
        "state": [
          {
            "k": "result",
            "v": "true"
          }
        ],
        "out": [
          "JUnit 5 assertions passed: true"
        ],
        "explain": {
          "hu": "JUnit 5 `@ParameterizedTest` + `@MethodSource` formában minden peremeset külön zöld sort kap.",
          "en": "Under JUnit 5 `@ParameterizedTest`, every edge case reports independently.",
          "zh": "在 JUnit 5 `@ParameterizedTest` 下每个边界用例独立汇报结果。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik JUnit 5 annotáció futtat le egy tesztmetódust több különböző bemeneti peremesettel?",
        "en": "Which JUnit 5 annotation runs a test method across multiple input edge cases?",
        "zh": "哪个 JUnit 5 注解可用多组输入边界运行同一测试方法？"
      },
      "opts": [
        {
          "hu": "`@ParameterizedTest` (pl. `@ValueSource` vagy `@MethodSource` forrással)",
          "en": "`@ParameterizedTest` (paired with `@ValueSource` or `@MethodSource`)",
          "zh": "`@ParameterizedTest`（配合 `@ValueSource` 或 `@MethodSource`）"
        },
        {
          "hu": "`@Deprecated`",
          "en": "`@Deprecated`",
          "zh": "`@Deprecated`"
        },
        {
          "hu": "`@Override`",
          "en": "`@Override`",
          "zh": "`@Override`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A paraméterezett tesztek kompaktak és pontosan jelzik, melyik bemenet bukott el.",
        "en": "Parameterized tests eliminate duplicate test code and pinpoint failing inputs.",
        "zh": "参数化测试消除重复代码并精确定位失败输入。"
      }
    }
  },
  {
    "id": "java-16",
    "num": 16,
    "track": "streams",
    "tier": "free",
    "title": {
      "hu": "Strukturált naplózás (SLF4J + `stderr` MCP szerverekhez)",
      "en": "Structured Logging (SLF4J + `stderr` for MCP)",
      "zh": "结构化日志（SLF4J 与 MCP `stderr` 规范）"
    },
    "summary": {
      "hu": "Paraméterezett SLF4J logolás (`log.info(\"tool={}\", name)`) és `System.err` stdio MCP-hez.",
      "en": "Parameterized SLF4J logging and strict `System.err` routing for stdio MCP servers.",
      "zh": "参数化 SLF4J 日志与 stdio MCP 严格的 `System.err` 路由。"
    },
    "agenticNote": {
      "hu": "Spring Boot MCP stdio szerverben kapcsold ki a banner-t (`spring.main.banner-mode=off`) és irányítsd a Logback-et `System.err`-re!",
      "en": "In Spring Boot stdio MCP servers, set `spring.main.banner-mode=off` and route Logback to `System.err`!",
      "zh": "Spring Boot stdio MCP 服务器务必设置 `spring.main.banner-mode=off` 并将 Logback 重定向至 `System.err`！"
    },
    "code": "public class Main {\n    static void logStderr(String event, String tool, long ms) {\n        System.err.printf(\"{\\\"event\\\":\\\"%s\\\",\\\"tool\\\":\\\"%s\\\",\\\"ms\\\":%d}%n\", event, tool, ms);\n    }\n    public static void main(String[] args) {\n        logStderr(\"tool_call\", \"weather\", 11);\n    }\n}",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "stream",
            "v": "System.err (MCP safe)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Spring ASCII banner `stdout`-ra írva azonnal eltörné az MCP klienst — mindig kapcsold ki stdio módban!",
          "en": "Spring Boot's ASCII banner on `stdout` would immediately break MCP JSON-RPC—always disable it!",
          "zh": "Spring Boot 默认 ASCII Banner 输出到 `stdout` 会直接破坏 MCP 协议，必须关闭！"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "json",
            "v": "structured telemetry"
          }
        ],
        "out": [
          "{\"event\":\"tool_call\",\"tool\":\"weather\",\"ms\":11}"
        ],
        "explain": {
          "hu": "Tiszta JSON sor OpenTelemetry / ELK / Micrometer számára.",
          "en": "Clean JSON line for OpenTelemetry / Micrometer observability.",
          "zh": "适配 OpenTelemetry 与 Micrometer 的纯净 JSON 日志。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "stdout",
            "v": "100% pure JSON-RPC"
          }
        ],
        "out": [
          "{\"event\":\"tool_call\",\"tool\":\"weather\",\"ms\":11}"
        ],
        "explain": {
          "hu": "Nulla `System.out.println` debug sor a szerverkódban.",
          "en": "Zero stray `System.out.println` debug calls in server code.",
          "zh": "杜绝服务端任何杂乱的 `System.out.println` 调试打印。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért kötelező `spring.main.banner-mode=off` és `System.err` Logback beállítás egy Spring Boot stdio MCP szerverben?",
        "en": "Why must a Spring Boot stdio MCP server set `spring.main.banner-mode=off` and route logs to `System.err`?",
        "zh": "为什么 Spring Boot stdio MCP 服务器必须配置 `spring.main.banner-mode=off` 且将日志输出到 `System.err`？"
      },
      "opts": [
        {
          "hu": "Mert a Spring ASCII banner és a `stdout` naplók tönkreteszik a JSON-RPC 2.0 üzenetfolyamot!",
          "en": "Because the Spring ASCII banner and `stdout` logs corrupt the JSON-RPC 2.0 protocol stream!",
          "zh": "因为 Spring ASCII Banner 与 `stdout` 日志会破坏 JSON-RPC 2.0 协议帧！"
        },
        {
          "hu": "Mert a banner lassítja a memóriát",
          "en": "Because the banner uses 2 GB RAM",
          "zh": "因为 Banner 占 2 GB 内存"
        },
        {
          "hu": "Mert Java 23-ban nincs `System.out`",
          "en": "Java 23 removed `System.out`",
          "zh": "Java 23 移除了 `System.out`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `spring.main.banner-mode=off` + `logging.pattern.console=` vagy `System.err` appender elengedhetetlen Spring AI MCP stdio-hoz!",
        "en": "Disabling the banner and routing logs to `System.err` is mandatory for Spring AI MCP stdio servers!",
        "zh": "关闭 Banner 并将日志导向 `System.err` 是 Spring AI MCP stdio 服务的必备配置！"
      }
    }
  },
  {
    "id": "java-17",
    "num": 17,
    "track": "streams",
    "tier": "free",
    "title": {
      "hu": "Maven (`pom.xml`) & Spring Boot Starter ökoszisztéma",
      "en": "Maven (`pom.xml`) & Spring Boot 3.4 Starters",
      "zh": "Maven (`pom.xml`) 与 Spring Boot 3.4 Starter 生态"
    },
    "summary": {
      "hu": "BOM (Bill of Materials) verzió-egységesítés és reprodukálható `./mvnw test`.",
      "en": "BOM dependency management and reproducible `./mvnw test` builds.",
      "zh": "BOM 统一依赖版本管理与跨机器可复现的 `./mvnw test`。"
    },
    "agenticNote": {
      "hu": "Mindig `./mvnw test` (Maven Wrapper) használatát írd az `AGENTS.md`-be, hogy az ágens a pontosan rögzített Maven verzióval építsen!",
      "en": "Put `./mvnw test` in `AGENTS.md` so coding agents always use the exact pinned Maven version!",
      "zh": "在 `AGENTS.md` 中推荐使用 `./mvnw test`，确保智能体始终使用锁定的 Maven 版本！"
    },
    "code": "public class Main {\n    public static void main(String[] args) {\n        String pom = \"\"\"\n                <parent>\n                  <groupId>org.springframework.boot</groupId>\n                  <artifactId>spring-boot-starter-parent</artifactId>\n                  <version>3.4.3</version>\n                </parent>\n                \"\"\";\n        System.out.println(\"Maven POM configured (\" + pom.length() + \" chars)\");\n    }\n}",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "parent BOM",
            "v": "Spring Boot 3.4.3"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `spring-boot-starter-parent` és `spring-ai-bom` összehangolja az összes csomagverziót.",
          "en": "Parent POM + `spring-ai-bom` align every transitive dependency version cleanly.",
          "zh": "父 POM 与 `spring-ai-bom` 自动对齐所有传递依赖版本。"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "wrapper",
            "v": "./mvnw test"
          }
        ],
        "out": [
          "Maven POM configured (147 chars)"
        ],
        "explain": {
          "hu": "A Maven Wrapper (`mvnw`) nulla előre telepített Maven nélkül is működik CI-ben.",
          "en": "The Maven Wrapper (`mvnw`) guarantees reproducible builds across developer laptops and CI.",
          "zh": "Maven Wrapper 保证本地与 CI 构建环境完全一致。"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "Java 23",
            "v": "<java.version>23</java.version>"
          }
        ],
        "out": [
          "Maven POM configured (147 chars)"
        ],
        "explain": {
          "hu": "Egységes, vállalati szabványú projektstruktúra.",
          "en": "Standardized enterprise build layout.",
          "zh": "标准化企业级项目构建骨架。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi a fő szerepe a Spring Boot + Spring AI BOM-nak (Bill of Materials) a `pom.xml`-ben?",
        "en": "What is the role of the Spring Boot & Spring AI BOM in `pom.xml`?",
        "zh": "`pom.xml` 中 Spring Boot 与 Spring AI BOM 的核心作用是什么？"
      },
      "opts": [
        {
          "hu": "Egységes, kompatibilis verziókat rögzít az összes modulhoz, megelőzve a függőség-ütközéseket",
          "en": "Pins compatible dependency versions across all modules, preventing version conflicts",
          "zh": "统一锁定兼容的模块依赖版本，避免传递依赖冲突"
        },
        {
          "hu": "Törli a teszteket build közben",
          "en": "Deletes tests during build",
          "zh": "构建时删除测试"
        },
        {
          "hu": "Csak Java 8-hoz való",
          "en": "Java 8 only",
          "zh": "仅限 Java 8"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "BOM-mal elkerülhető a klasszikus JAR-hell ütközés nagy Spring alkalmazásokban.",
        "en": "BOM dependency management prevents classic classpath conflicts in enterprise Spring apps.",
        "zh": "BOM 依赖管理有效消除企业级 Spring 应用的类路径冲突。"
      }
    }
  },
  {
    "id": "java-18",
    "num": 18,
    "track": "streams",
    "tier": "free",
    "title": {
      "hu": "Biztonságos alfolyamat (`ProcessBuilder` — nulla shell!)",
      "en": "Safe Subprocesses with `ProcessBuilder`",
      "zh": "安全子进程（`ProcessBuilder` 无 Shell 执行）"
    },
    "summary": {
      "hu": "Argumentumlista, `redirectErrorStream(true)` és időkorlátos `waitFor(30, SECONDS)`.",
      "en": "Direct argv list, merged output stream, and strict `waitFor(timeout)` bounds.",
      "zh": "参数列表直连执行、合并错误流与严格 `waitFor` 超时控制。"
    },
    "agenticNote": {
      "hu": "A Java `ProcessBuilder(\"mvn\", \"-q\", \"test\")` soha nem indít shellt — immunis a `; rm -rf` injekcióra!",
      "en": "`new ProcessBuilder(\"mvn\", \"-q\", \"test\")` never invokes a shell—immune to command injection!",
      "zh": "`ProcessBuilder` 以参数列表启动，绝不经过 Shell，天然免疫命令注入！"
    },
    "code": "import java.util.List;\n\npublic class Main {\n    public static void main(String[] args) {\n        var pb = new ProcessBuilder(List.of(\"mvn\", \"-q\", \"test\"));\n        pb.redirectErrorStream(true);\n        System.out.println(\"Safe ProcessBuilder argv: \" + pb.command());\n    }\n}",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "argv",
            "v": "[\"mvn\", \"-q\", \"test\"]"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Soha ne add át `\"sh\", \"-c\", userCmd` formában! Mindig közvetlen engedélylistás parancsot adj meg.",
          "en": "Never pass `\"sh\", \"-c\", userCmd`—always invoke allowlisted binaries directly!",
          "zh": "切勿传入 `\"sh\", \"-c\"`，始终直接调用白名单程序！"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "stderr",
            "v": "merged cleanly"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `redirectErrorStream(true)` egyesíti a hibákat a kimenettel, elkerülve a pipe-buffer deadlockot.",
          "en": "`redirectErrorStream(true)` merges stderr into stdout and prevents pipe-buffer deadlocks.",
          "zh": "`redirectErrorStream(true)` 合并标准错误与输出，防止管道缓冲死锁。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "timeout",
            "v": "p.waitFor(30, SECONDS)"
          }
        ],
        "out": [
          "Safe ProcessBuilder argv: [mvn, -q, test]"
        ],
        "explain": {
          "hu": "Időtúllépésnél `p.destroyForcibly()` gondoskodik a megakadt folyamat leállításáról.",
          "en": "On timeout, `p.destroyForcibly()` terminates any runaway child process.",
          "zh": "超时时调用 `p.destroyForcibly()` 强制回收失控子进程。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért fontos `pb.redirectErrorStream(true)` (vagy két párhuzamos olvasó) egy `ProcessBuilder` indításakor?",
        "en": "Why use `pb.redirectErrorStream(true)` (or drain stdout & stderr concurrently) with `ProcessBuilder`?",
        "zh": "使用 `ProcessBuilder` 时为何建议开启 `redirectErrorStream(true)`？"
      },
      "opts": [
        {
          "hu": "Ha a gyermekfolyamat megtölti az olvasatlan `stderr` OS puffert, holtpontba kerülhet a `waitFor()` előtt",
          "en": "If an unread `stderr` OS pipe buffer fills up, the child process can deadlock before `waitFor()`",
          "zh": "若未读取的 `stderr` 系统管道缓冲被写满，子进程会在 `waitFor()` 前永久阻塞死锁"
        },
        {
          "hu": "Különben nem fordul le",
          "en": "Won't compile otherwise",
          "zh": "否则无法编译"
        },
        {
          "hu": "Titkosítja a kimenetet",
          "en": "Encrypts output",
          "zh": "加密输出"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `redirectErrorStream(true)` egyetlen csatornára egyesíti a teljes kimenetet — tiszta és deadlock-mentes!",
        "en": "Merging stderr into stdout gives one clean stream to drain with zero pipe deadlock risk!",
        "zh": "合并流后仅需消费单条输出流，简洁且零死锁风险！"
      }
    }
  },
  {
    "id": "java-19",
    "num": 19,
    "track": "concurrency",
    "tier": "free",
    "title": {
      "hu": "Java 21/23 Virtuális Szálak (Project Loom)",
      "en": "Java 21/23 Virtual Threads (Project Loom)",
      "zh": "Java 21/23 虚拟线程（Project Loom）"
    },
    "summary": {
      "hu": "Millió blokkoló stílusú, mégis ultrakönnyű I/O feladat `Executors.newVirtualThreadPerTaskExecutor()`-ral!",
      "en": "Run massive concurrent I/O with simple synchronous code via `Executors.newVirtualThreadPerTaskExecutor()`!",
      "zh": "用直观的同步代码风格驱动海量轻量并发 I/O：`newVirtualThreadPerTaskExecutor()`！"
    },
    "agenticNote": {
      "hu": "Spring Boot 3.4-ben egyetlen sor (`spring.threads.virtual.enabled=true`) virtuális szálakra kapcsolja a teljes webszervert és az LLM klienseket!",
      "en": "One Spring Boot 3.4 property (`spring.threads.virtual.enabled=true`) puts Tomcat and agents on Virtual Threads!",
      "zh": "Spring Boot 3.4 只需一行配置 `spring.threads.virtual.enabled=true` 即可全站启用虚拟线程！"
    },
    "code": "import java.util.concurrent.Executors;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        try (var exec = Executors.newVirtualThreadPerTaskExecutor()) {\n            var f1 = exec.submit(() -> \"Hill:-7C\");\n            var f2 = exec.submit(() -> \"Park:-2C\");\n            System.out.println(f1.get() + \" | \" + f2.get());\n        }\n    }\n}",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "Loom",
            "v": "1 virtual thread per task"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Ne pool-ozz virtuális szálakat! Olcsók (~KB) — minden feladathoz indíts újat, és korlátozáshoz használj `Semaphore`-t!",
          "en": "Never pool virtual threads! Spawn one per task and bound downstream concurrency with a `Semaphore`!",
          "zh": "切勿池化虚拟线程！按任务按需创建，并用 `Semaphore` 限制下游并发度！"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "parallel",
            "v": "f1 & f2 concurrent"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Hálózati várakozás közben a JVM automatikusan lecsatolja (unmount) a virtuális szálat a hordozó OS szálról!",
          "en": "During blocking I/O, the JVM automatically unmounts the virtual thread off its carrier OS thread!",
          "zh": "遇到阻塞 I/O 时，JVM 自动将虚拟线程从载体 OS 线程卸载！"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "joined",
            "v": "auto-closed by try"
          }
        ],
        "out": [
          "Hill:-7C | Park:-2C"
        ],
        "explain": {
          "hu": "Egyszerű szekvenciális kód, reaktív WebFlux-szintű skálázhatósággal!",
          "en": "Readable imperative code with reactive-level I/O scalability!",
          "zh": "直观的顺序代码风格，坐享响应式级高并发吞吐！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Szabad-e fix méretű thread poolban újrafelhasználni a Java 23 virtuális szálakat?",
        "en": "Should you pool Java 23 Virtual Threads in a fixed-size thread pool?",
        "zh": "应该像平台线程一样用固定线程池复用 Java 23 虚拟线程吗？"
      },
      "opts": [
        {
          "hu": "Nem! Mindig hozz létre új virtuális szálat feladatonként, és párhuzamosság korlátozására használj `Semaphore`-t",
          "en": "No! Always create a fresh virtual thread per task, and use a `Semaphore` to cap external concurrency",
          "zh": "不要！应为每个任务创建新虚拟线程，并用 `Semaphore` 限制外部并发上限"
        },
        {
          "hu": "Igen, mindig fix 10-es pool kell",
          "en": "Yes, always pool 10 virtual threads",
          "zh": "是的，总是固定池化 10 个"
        },
        {
          "hu": "Csak CPU-bányászathoz valók",
          "en": "Only for CPU-bound mining",
          "zh": "仅适合 CPU 密集挖矿"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A virtuális szálak létrehozása olcsó; a `Semaphore` sokkal tisztábban korlátozza a DB vagy LLM API párhuzamosságot.",
        "en": "Virtual threads are cheap to create; `Semaphore` cleanly caps downstream API/DB concurrency.",
        "zh": "虚拟线程创建极廉价，用信号量限流更符合设计初衷。"
      }
    }
  },
  {
    "id": "java-20",
    "num": 20,
    "track": "concurrency",
    "tier": "free",
    "title": {
      "hu": "`ReentrantLock` & `Semaphore` (Kerüld a carrier pinning-et!)",
      "en": "`ReentrantLock` & `Semaphore` for Virtual Threads",
      "zh": "`ReentrantLock` 与 `Semaphore`（避免虚拟线程钉住）"
    },
    "summary": {
      "hu": "Virtuális-szál-barát zárolás és LLM API párhuzamossági korlátozás.",
      "en": "Virtual-thread-friendly locking and bounded downstream concurrency via `Semaphore`.",
      "zh": "对虚拟线程友好的锁原语以及使用 `Semaphore` 管控 LLM 并发速率。"
    },
    "agenticNote": {
      "hu": "Hosszú I/O műveletek körül használj `ReentrantLock`-ot vagy `Semaphore`-t (Java 21–23-ban a `synchronized` + I/O lefoghatja a carrier szálat)!",
      "en": "Use `ReentrantLock` or `Semaphore` around I/O instead of `synchronized` to avoid virtual-thread pinning!",
      "zh": "在含 I/O 的临界区优先用 `ReentrantLock` 或 `Semaphore`，避免 Java 21–23 中的载体线程钉住（pinning）！"
    },
    "code": "import java.util.concurrent.Semaphore;\nimport java.util.concurrent.atomic.AtomicInteger;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        var sem = new Semaphore(2);\n        var tokens = new AtomicInteger(0);\n        sem.acquire();\n        try {\n            tokens.addAndGet(350);\n        } finally {\n            sem.release();\n        }\n        System.out.println(\"tokens=\" + tokens.get());\n    }\n}",
    "steps": [
      {
        "line": 5,
        "state": [
          {
            "k": "Semaphore",
            "v": "2 concurrent permits"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `Semaphore(2)` korlátozza az egyidejű API/embedding kéréseket.",
          "en": "`Semaphore(2)` bounds in-flight API or embedding requests cleanly.",
          "zh": "`Semaphore(2)` 将并发外部 API 请求严格限制在 2 个以内。"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "AtomicInteger",
            "v": "lock-free +350"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `AtomicInteger` lock nélkül, atomi CPU utasítással számolja a tokeneket.",
          "en": "`AtomicInteger` updates token budgets lock-free across virtual threads.",
          "zh": "`AtomicInteger` 在虚拟线程间无锁精准计费。"
        }
      },
      {
        "line": 11,
        "state": [
          {
            "k": "finally",
            "v": "guaranteed release"
          }
        ],
        "out": [
          "tokens=350"
        ],
        "explain": {
          "hu": "A `try / finally { sem.release(); }` kivétel esetén is visszaadja az engedélyt.",
          "en": "`try / finally` guarantees the permit releases even on exceptions.",
          "zh": "`try / finally` 确保异常时也归还许可。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért ajánlott `ReentrantLock` a `synchronized` helyett, ha I/O hívás van a kritikus szakaszban Java 21–23 virtuális szálakon?",
        "en": "Why prefer `ReentrantLock` over `synchronized` around I/O on Java 21–23 Virtual Threads?",
        "zh": "在 Java 21–23 虚拟线程中，若临界区包含 I/O 为何推荐 `ReentrantLock` 而非 `synchronized`？"
      },
      "opts": [
        {
          "hu": "A `ReentrantLock` engedi a virtuális szál lecsatolását (unmount) I/O várakozáskor, elkerülve a carrier-thread pinninget",
          "en": "`ReentrantLock` allows unmounting the virtual thread during I/O, avoiding carrier-thread pinning",
          "zh": "`ReentrantLock` 允许 I/O 阻塞时卸载虚拟线程，避免钉住载体 OS 线程"
        },
        {
          "hu": "A `synchronized` nem fordul le Java 23-ban",
          "en": "`synchronized` was removed in Java 23",
          "zh": "Java 23 移除了 `synchronized`"
        },
        {
          "hu": "A `ReentrantLock` nem igényel `unlock()`-ot",
          "en": "`ReentrantLock` needs no `unlock()`",
          "zh": "`ReentrantLock` 不需要解锁"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ne feledd: `ReentrantLock` esetén mindig `try { ... } finally { lock.unlock(); }` blokkot írj!",
        "en": "Always pair `lock.lock()` with `try { ... } finally { lock.unlock(); }`!",
        "zh": "使用 `ReentrantLock` 务必搭配 `try { ... } finally { lock.unlock(); }`！"
      }
    }
  },
  {
    "id": "java-21",
    "num": 21,
    "track": "concurrency",
    "tier": "free",
    "title": {
      "hu": "`CompletableFuture` időkorlátok (`orTimeout`) & fan-out",
      "en": "`CompletableFuture` Timeouts & Parallel Fan-Out",
      "zh": "`CompletableFuture` 超时控制与并发扇出"
    },
    "summary": {
      "hu": "Párhuzamos lekérdezések `.orTimeout(2, SECONDS)` határidővel és `.exceptionally(...)` tartalékággal.",
      "en": "Parallel async fan-out with `.orTimeout()` deadlines and `.exceptionally()` fallbacks.",
      "zh": "借助 `.orTimeout()` 超时预算与 `.exceptionally()` 降级优雅编排并发请求。"
    },
    "agenticNote": {
      "hu": "Mindig csatolj `.orTimeout(...)`-ot külső hívásokhoz — sose hagyj időkorlát nélküli `CompletableFuture.join()`-t!",
      "en": "Always attach `.orTimeout(...)` before `.join()` so slow upstreams can never stall your agent!",
      "zh": "调用 `.join()` 前务必加上 `.orTimeout(...)`，绝不让慢上游拖死智能体！"
    },
    "code": "import java.util.concurrent.CompletableFuture;\nimport java.util.concurrent.TimeUnit;\n\npublic class Main {\n    public static void main(String[] args) {\n        var f1 = CompletableFuture.supplyAsync(() -> \"docs:200\").orTimeout(2, TimeUnit.SECONDS);\n        var f2 = CompletableFuture.supplyAsync(() -> \"api:200\").orTimeout(2, TimeUnit.SECONDS);\n        CompletableFuture.allOf(f1, f2).join();\n        System.out.println(f1.join() + \" \" + f2.join());\n    }\n}",
    "steps": [
      {
        "line": 5,
        "state": [
          {
            "k": "timeout",
            "v": "2s budget per future"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `.orTimeout(2, SECONDS)` időtúllépésnél `TimeoutException`-nel zárja a future-t.",
          "en": "`.orTimeout(2, SECONDS)` completes exceptionally with `TimeoutException` if exceeded.",
          "zh": "`.orTimeout` 超时后自动以 `TimeoutException` 结束。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "allOf",
            "v": "waits for both concurrently"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Mindkét hívás párhuzamosan fut — az összidő a lassabb hívás ideje, nem az összegük.",
          "en": "Both calls run in parallel—total wall time equals `max(t1, t2)`, not `t1 + t2`.",
          "zh": "两个请求并行执行，总耗时为两者较大值而非之和。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "out",
            "v": "docs:200 api:200"
          }
        ],
        "out": [
          "docs:200 api:200"
        ],
        "explain": {
          "hu": "Kombinálható `Executors.newVirtualThreadPerTaskExecutor()`-ral is második argumentumként!",
          "en": "Pass a virtual-thread executor as the 2nd arg to `supplyAsync(..., vexec)` for Loom speed!",
          "zh": "向 `supplyAsync` 传入虚拟线程执行器即可兼具 Loom 并发能力！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit ad hozzá a `.orTimeout(3, TimeUnit.SECONDS)` egy `CompletableFuture`-höz?",
        "en": "What does `.orTimeout(3, TimeUnit.SECONDS)` add to a `CompletableFuture`?",
        "zh": "为 `CompletableFuture` 添加 `.orTimeout(3, TimeUnit.SECONDS)` 会产生什么效果？"
      },
      "opts": [
        {
          "hu": "Ha 3 mp-en belül nem készül el, automatikusan `TimeoutException`-nel lezárja a feladatot",
          "en": "Automatically fails the future with `TimeoutException` if it does not finish within 3 seconds",
          "zh": "若 3 秒内未完成则自动以 `TimeoutException` 异常结束"
        },
        {
          "hu": "3 másodpercet alszik indulás előtt",
          "en": "Sleeps 3 seconds before starting",
          "zh": "启动前休眠 3 秒"
        },
        {
          "hu": "Háromszor újrapróbálkozik",
          "en": "Retries 3 times",
          "zh": "重试 3 次"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `.completeOnTimeout(fallback, 3, SECONDS)` pedig akár biztonságos tartalékértékkel is le tudja zárni!",
        "en": "You can also use `.completeOnTimeout(fallback, 3, SECONDS)` when a default value is safe!",
        "zh": "需要兜底默认值时还可使用 `.completeOnTimeout(fallback, 3, SECONDS)`！"
      }
    }
  },
  {
    "id": "java-22",
    "num": 22,
    "track": "concurrency",
    "tier": "free",
    "title": {
      "hu": "Java 23 Strukturált Konkurencia (`StructuredTaskScope`)",
      "en": "Java 23 Structured Concurrency Concepts",
      "zh": "Java 23 结构化并发理念 (`StructuredTaskScope`)"
    },
    "summary": {
      "hu": "Alfeladatok közös élettartama: ha az egyik elbukik, a többi automatikusan megszakad!",
      "en": "Scoped subtask lifetimes: when one fails (`ShutdownOnFailure`), siblings cancel automatically!",
      "zh": "作用域绑定子任务生命周期：任一失败即自动取消全部兄弟任务！"
    },
    "agenticNote": {
      "hu": "A strukturált konkurencia megakadályozza a szál-szivárgást és tiszta stack-fát ad többágenses hívásoknál!",
      "en": "Structured concurrency prevents leaked subtasks and produces clean thread dumps for multi-agent swarms!",
      "zh": "结构化并发彻底杜绝孤儿线程泄漏，并让多智能体线程转储层次清晰！"
    },
    "code": "import java.util.concurrent.Executors;\nimport java.util.concurrent.Future;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        try (var scope = Executors.newVirtualThreadPerTaskExecutor()) {\n            Future<String> a = scope.submit(() -> \"research:ok\");\n            Future<String> b = scope.submit(() -> \"audit:ok\");\n            System.out.println(a.get() + \" + \" + b.get());\n        }\n    }\n}",
    "steps": [
      {
        "line": 5,
        "state": [
          {
            "k": "scope",
            "v": "lexical try-with-resources"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A feladatok élettartama szigorúan a `try` blokkhoz kötött — nem szökhet ki árva háttérszál.",
          "en": "Subtask lifetimes are strictly bound to the lexical `try` block—zero orphan threads.",
          "zh": "子任务生命周期严格绑定词法 `try` 块，零孤儿后台线程。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "fan-out",
            "v": "research + audit"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Java 23 preview `StructuredTaskScope.ShutdownOnFailure` egy hiba esetén megszakítja a másikat is.",
          "en": "With `StructuredTaskScope.ShutdownOnFailure`, any failure cancels remaining subtasks automatically.",
          "zh": "搭配 `StructuredTaskScope.ShutdownOnFailure` 任一失败即联动取消其余子任务。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "joined",
            "v": "research:ok + audit:ok"
          }
        ],
        "out": [
          "research:ok + audit:ok"
        ],
        "explain": {
          "hu": "Tiszta, átlátható párhuzamos végrehajtás.",
          "en": "Clean, auditable concurrent orchestration.",
          "zh": "清晰可审计的并发编排。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi a strukturált konkurencia legfőbb ígérete Java 23-ban?",
        "en": "What is the core guarantee of structured concurrency in Java 23?",
        "zh": "Java 23 结构化并发的核心承诺是什么？"
      },
      "opts": [
        {
          "hu": "A szülő blokk nem térhet vissza, amíg minden elindított alfeladat be nem fejeződött vagy meg nem szakadt",
          "en": "The parent scope cannot exit until every spawned subtask has completed or been canceled",
          "zh": "父作用域在所有派生的子任务完成或被取消前绝不提前返回"
        },
        {
          "hu": "Csak 1 CPU magot használ",
          "en": "Uses only 1 CPU core",
          "zh": "只使用 1 个 CPU 核心"
        },
        {
          "hu": "Kikapcsolja a kivételeket",
          "en": "Disables exceptions",
          "zh": "禁用异常"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Pontosan úgy strukturálja a párhuzamos ágakat, ahogy az `if`/`for` strukturálja a szekvenciális kódot.",
        "en": "Structures concurrent subtasks just as cleanly as `if`/`for` structure sequential control flow.",
        "zh": "像 `if`/`for` 结构化顺序代码一样优雅地结构化并发子任务。"
      }
    }
  },
  {
    "id": "java-23",
    "num": 23,
    "track": "concurrency",
    "tier": "free",
    "title": {
      "hu": "Szálbiztos tárolók: `ConcurrentHashMap` & `ArrayBlockingQueue`",
      "en": "`ConcurrentHashMap` & Bounded `ArrayBlockingQueue`",
      "zh": "线程安全容器：`ConcurrentHashMap` 与有界队列"
    },
    "summary": {
      "hu": "Atomi `computeIfAbsent` gyorsítótárazás és korlátos sor visszanyomással.",
      "en": "Atomic `computeIfAbsent` caching and bounded producer-consumer queues.",
      "zh": "原子 `computeIfAbsent` 缓存与带背压的有界生产者-消费者队列。"
    },
    "agenticNote": {
      "hu": "A `ConcurrentHashMap.computeIfAbsent` atomi módon futtatja a gyártó függvényt — ideális gyorsítótár ágensekhez!",
      "en": "`ConcurrentHashMap.computeIfAbsent` deduplicates per-key initialization atomically!",
      "zh": "`ConcurrentHashMap.computeIfAbsent` 按键原子初始化，杜绝重复计算！"
    },
    "code": "import java.util.concurrent.ConcurrentHashMap;\n\npublic class Main {\n    public static void main(String[] args) {\n        var cache = new ConcurrentHashMap<String, String>();\n        String v = cache.computeIfAbsent(\"budapest\", k -> \"Park:-2C\");\n        System.out.println(\"cached=\" + v + \" size=\" + cache.size());\n    }\n}",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "map",
            "v": "ConcurrentHashMap (thread-safe)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A sima `HashMap` több szálból írva végtelen ciklust vagy adatsérülést okoz — mindig `ConcurrentHashMap`-et használj!",
          "en": "Plain `HashMap` corrupts state under concurrent writes—always use `ConcurrentHashMap`!",
          "zh": "多线程写普通 `HashMap` 会导致数据损坏，务必使用 `ConcurrentHashMap`！"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "atomic",
            "v": "computeIfAbsent"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Egyszerű gyors számításoknál szálbiztos (hosszú hálózati hívásokhoz használj `CompletableFuture` cache-t!).",
          "en": "Keep `computeIfAbsent` lambdas fast; for slow network/LLM calls, cache a `CompletableFuture`!",
          "zh": "`computeIfAbsent` 内保持轻量；慢网络或 LLM 调用建议缓存 `CompletableFuture`！"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "out",
            "v": "cached=Park:-2C size=1"
          }
        ],
        "out": [
          "cached=Park:-2C size=1"
        ],
        "explain": {
          "hu": "Tiszta, nagy teljesítményű konkurens adattárolás.",
          "en": "Clean, high-throughput concurrent caching.",
          "zh": "简洁高吞吐的并发缓存实践。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes `CompletableFuture<V>`-t tárolni egy `ConcurrentHashMap`-ben lassú LLM/HTTP hívások cache-eléséhez?",
        "en": "Why store `CompletableFuture<V>` in `ConcurrentHashMap` when caching slow LLM/HTTP calls?",
        "zh": "缓存耗时 LLM/HTTP 请求时，为何推荐在 `ConcurrentHashMap` 中存储 `CompletableFuture<V>`？"
      },
      "opts": [
        {
          "hu": "Így nem blokkolja a map bucket lockját hálózati I/O közben, mégis összefogja az egyidejű kéréseket",
          "en": "Avoids holding the map bucket lock during slow I/O while still deduplicating concurrent misses",
          "zh": "避免耗时 I/O 长时间占用哈希桶锁，同时依然能合并并发回源请求"
        },
        {
          "hu": "Mert a `ConcurrentHashMap` nem tárolhat `String`-et",
          "en": "`ConcurrentHashMap` cannot store `String`",
          "zh": "`ConcurrentHashMap` 不能存字符串"
        },
        {
          "hu": "Csak Spring WebFlux-ban működik",
          "en": "WebFlux only",
          "zh": "仅限 WebFlux"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ez a klasszikus Java non-blocking memoizer minta (Brian Goetz: *Java Concurrency in Practice*).",
        "en": "The classic non-blocking memoizer pattern from *Java Concurrency in Practice*.",
        "zh": "源自《Java 并发编程实战》的经典非阻塞记忆化缓存模式。"
      }
    }
  },
  {
    "id": "java-24",
    "num": 24,
    "track": "concurrency",
    "tier": "free",
    "title": {
      "hu": "Spring Boot 3.4 DI & Konstruktor-injektálás",
      "en": "Spring Boot 3.4 DI & Constructor Injection",
      "zh": "Spring Boot 3.4 依赖注入与构造器注入"
    },
    "summary": {
      "hu": "Miért használj `private final` konstruktor-injektálást a régi `@Autowired` mező helyett.",
      "en": "Why immutable `private final` constructor injection beats legacy field `@Autowired`.",
      "zh": "为何不可变 `private final` 构造器注入全面优于过时的字段 `@Autowired`。"
    },
    "agenticNote": {
      "hu": "Konstruktor-injektálással a Spring szolgáltatásaid 100%-ban tesztelhetők sima JUnit 5-tel Spring konténer indítása nélkül (50 ms vs 5 mp)!",
      "en": "Constructor injection lets agents unit-test Spring services in plain JUnit 5 in 50ms instead of booting the full context!",
      "zh": "构造器注入让智能体无需启动 Spring 容器即可在 50ms 内用纯 JUnit 5 完成单测！"
    },
    "code": "interface Tool { String run(String arg); }\nrecord EchoTool() implements Tool { public String run(String a) { return \"echo:\" + a; } }\n\npublic class Main {\n    private final Tool tool;\n    public Main(Tool tool) { this.tool = tool; }\n    public String exec(String s) { return tool.run(s); }\n    public static void main(String[] args) {\n        System.out.println(new Main(new EchoTool()).exec(\"spring\"));\n    }\n}",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "field",
            "v": "private final Tool (immutable)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `final` mező garantálja, hogy a függőség sosem lehet `null` és szálbiztos publikálást kap.",
          "en": "`final` guarantees non-null wiring and safe publication across threads.",
          "zh": "`final` 保证依赖绝不为空且跨线程安全可见。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "Spring",
            "v": "single ctor needs no @Autowired"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Egyetlen konstruktornál a Spring automatikusan injektál `@Autowired` annotáció nélkül is.",
          "en": "Spring automatically injects a single constructor without needing `@Autowired`.",
          "zh": "单构造函数时 Spring 自动注入，无需冗余 `@Autowired`。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "unit test",
            "v": "new Main(fakeTool) in 1ms"
          }
        ],
        "out": [
          "echo:spring"
        ],
        "explain": {
          "hu": "Villámgyors, keretrendszer-független tesztelhetőség.",
          "en": "Instant, framework-free unit testing.",
          "zh": "脱离容器即可极速单测。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért jobb a `private final` konstruktor-injektálás a mezőszintű `@Autowired`-nál Spring Boot 3.4-ben?",
        "en": "Why is `private final` constructor injection preferred over field `@Autowired` in Spring Boot 3.4?",
        "zh": "为什么 Spring Boot 3.4 强烈推荐构造器注入替代字段 `@Autowired`？"
      },
      "opts": [
        {
          "hu": "Immutabilis `final` mezők, explicit függőségek, körkörös függőség korai kiszűrése és 1ms-os JUnit 5 tesztelhetőség",
          "en": "Immutable `final` fields, explicit dependencies, early circular-dep detection, and 1ms plain JUnit 5 tests",
          "zh": "支持 `final` 不可变、依赖显式透明、提前暴露循环依赖且支持毫秒级纯 JUnit 5 单测"
        },
        {
          "hu": "Kikapcsolja a Spring biztonságot",
          "en": "Disables Spring Security",
          "zh": "关闭 Spring Security"
        },
        {
          "hu": "Kevesebb HTTP portot nyit",
          "en": "Opens fewer ports",
          "zh": "少开端口"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A Spring csapat hivatalos ajánlása minden modern Spring Boot alkalmazásban.",
        "en": "Official best practice recommended by the Spring Framework team.",
        "zh": "Spring 官方团队在所有现代项目中力推的首选方式。"
      }
    }
  },
  {
    "id": "java-25",
    "num": 25,
    "track": "concurrency",
    "tier": "free",
    "title": {
      "hu": "Típusos konfiguráció: `@ConfigurationProperties` record + validáció",
      "en": "Typed Config: `@ConfigurationProperties` Records",
      "zh": "强类型配置：`@ConfigurationProperties` 记录类与校验"
    },
    "summary": {
      "hu": "`@Validated` + `@NotBlank`/`@Min` indításkori hibajelzéssel hiányzó API-kulcsnál.",
      "en": "Immutable `@ConfigurationProperties` records with `@Validated` fail-fast startup checks.",
      "zh": "结合 `@Validated` 注解在启动阶段快速拦截缺失或非法配置。"
    },
    "agenticNote": {
      "hu": "Használj `@ConfigurationProperties` Java record-ot szétszórt `@Value(\"${...}\")` stringek helyett — teljes IDE és ágens támogatással!",
      "en": "Prefer `@ConfigurationProperties` records over scattered `@Value` strings for validated, typed config!",
      "zh": "用 `@ConfigurationProperties` 记录替代零散 `@Value` 字符串，享受完整类型与启动校验！"
    },
    "code": "record AgentProps(String model, int maxSteps) {\n    AgentProps {\n        if (model == null || model.isBlank()) throw new IllegalArgumentException(\"model required\");\n        if (maxSteps < 1 || maxSteps > 12) throw new IllegalArgumentException(\"maxSteps 1..12\");\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        var props = new AgentProps(\"claude-sonnet-4\", 6);\n        System.out.println(props);\n    }\n}",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "immutable",
            "v": "@ConfigurationProperties record"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Spring Boot 3.4 közvetlenül köti az `application.yml` / env kulcsokat a `record` konstruktorához.",
          "en": "Spring Boot 3.4 binds `application.yml` and env vars straight to the record constructor.",
          "zh": "Spring Boot 3.4 直接将配置与环境变量绑定至记录构造函数。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "fail-fast",
            "v": "validates at boot time"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Hibás `maxSteps` esetén az alkalmazás már indításkor egyértelmű hibával megáll.",
          "en": "Invalid bounds fail cleanly at startup instead of silently misbehaving in prod.",
          "zh": "非法参数在启动时即报错退出，绝不带病上线。"
        }
      },
      {
        "line": 10,
        "state": [
          {
            "k": "props",
            "v": "claude-sonnet-4, maxSteps=6"
          }
        ],
        "out": [
          "AgentProps[model=claude-sonnet-4, maxSteps=6]"
        ],
        "explain": {
          "hu": "Titkos kulcsokhoz ne tegyél `apiKey`-t a `toString()`-be — írd felül maszkolással!",
          "en": "Override `toString()` to mask secrets like `apiKey` so logs never leak them!",
          "zh": "包含密钥字段时务必重写 `toString()` 做掩码，防止日志泄密！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes felülírni a `toString()` metódust egy `apiKey` mezőt tartalmazó Java `record`-on?",
        "en": "Why override `toString()` on a Java `record` that holds an `apiKey` field?",
        "zh": "为什么含 `apiKey` 字段的 Java `record` 必须重写 `toString()`？"
      },
      "opts": [
        {
          "hu": "A generált `toString()` kiírja minden mező értékét, így naplózáskor kiszivárogna az `apiKey`!",
          "en": "The auto-generated `toString()` prints every field verbatim, leaking `apiKey` into logs!",
          "zh": "自动生成的 `toString()` 会明文打印所有字段，导致 `apiKey` 泄漏进日志！"
        },
        {
          "hu": "Mert a `record`-oknak nincs `toString()`-je",
          "en": "Records have no `toString()`",
          "zh": "record 没有 `toString()`"
        },
        {
          "hu": "Különben a Spring nem indul el",
          "en": "Spring fails to boot otherwise",
          "zh": "否则 Spring 无法启动"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A titkos mezőket mindig `\"***\"`-ként jelenítsd meg `toString()`-ben és `@JsonIgnore`-ral JSON-ban!",
        "en": "Mask secrets as `\"***\"` in `toString()` and annotate with `@JsonIgnore` for JSON safety!",
        "zh": "敏感字段在 `toString()` 中掩码为 `\"***\"`，并在 JSON 中标注 `@JsonIgnore`！"
      }
    }
  },
  {
    "id": "java-26",
    "num": 26,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Spring Boot 3.4 `@RestController` & `ProblemDetail` (RFC 9457)",
      "en": "Spring Boot 3.4 `@RestController` & `ProblemDetail`",
      "zh": "Spring Boot 3.4 `@RestController` 与 RFC 9457 标准错误"
    },
    "summary": {
      "hu": "Tiszta REST végpontok és szabványos JSON hiba-borítékok (`ProblemDetail`).",
      "en": "Clean REST endpoints paired with RFC 9457 `ProblemDetail` error envelopes.",
      "zh": "规范 REST 接口与开箱即用的 RFC 9457 `ProblemDetail` 标准错误响应。"
    },
    "agenticNote": {
      "hu": "A szabványos RFC 9457 `ProblemDetail` válaszok géppel egységesen feldolgozhatók az API-t hívó ágensek számára!",
      "en": "Standardized RFC 9457 `ProblemDetail` responses let calling agents parse API errors uniformly!",
      "zh": "标准化 RFC 9457 错误信封让调用 API 的智能体能统一解析错误原因！"
    },
    "code": "record HealthOut(String status, String runtime) {}\n\npublic class Main {\n    // @GetMapping(\"/health\") in Spring Boot 3.4:\n    static HealthOut health() { return new HealthOut(\"ok\", \"Java 23 / Spring Boot 3.4\"); }\n    public static void main(String[] args) {\n        System.out.println(\"GET /health -> 200 \" + health());\n    }\n}",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "DTO",
            "v": "HealthOut record"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Jackson automatikusan JSON-ná szerializálja a `record` válaszokat.",
          "en": "Jackson automatically serializes Java `record` responses to JSON.",
          "zh": "Jackson 自动将 Java `record` 响应序列化为 JSON。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "errors",
            "v": "RFC 9457 ProblemDetail"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Globális `@RestControllerAdvice` alakítja át a hibákat egységes `ProblemDetail` JSON-ra (stacktrace szivárgás nélkül!).",
          "en": "A global `@RestControllerAdvice` turns exceptions into clean `ProblemDetail` JSON without leaking stack traces!",
          "zh": "通过全局 `@RestControllerAdvice` 统一输出 `ProblemDetail`，绝不泄漏堆栈！"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "200 OK",
            "v": "HealthOut"
          }
        ],
        "out": [
          "GET /health -> 200 HealthOut[status=ok, runtime=Java 23 / Spring Boot 3.4]"
        ],
        "explain": {
          "hu": "Virtuális szálakkal együtt óriási párhuzamosságot kezel egyszerű kóddal.",
          "en": "Scales to massive concurrency on Virtual Threads with simple imperative code.",
          "zh": "搭配虚拟线程以直观同步代码支撑超高并发。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes `ProblemDetail` (RFC 9457) formátumot visszaadni Spring Boot 3.4 API hibáknál?",
        "en": "Why return RFC 9457 `ProblemDetail` envelopes for errors in Spring Boot 3.4 APIs?",
        "zh": "为什么 Spring Boot 3.4 API 推荐使用 RFC 9457 `ProblemDetail` 错误格式？"
      },
      "opts": [
        {
          "hu": "Egységes, géppel olvasható hiba-sémát (`type`, `title`, `status`, `detail`) ad belső stacktrace szivárgása nélkül",
          "en": "Provides a standardized machine-readable error contract (`type`, `title`, `status`, `detail`) without leaking stack traces",
          "zh": "提供标准机器可读错误契约（`type`/`title`/`status`/`detail`）且不暴露内部堆栈"
        },
        {
          "hu": "HTML-t küld JSON helyett",
          "en": "Returns HTML instead of JSON",
          "zh": "返回 HTML 而非 JSON"
        },
        {
          "hu": "Kikapcsolja a HTTP státuszkódokat",
          "en": "Disables HTTP status codes",
          "zh": "禁用 HTTP 状态码"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `spring.mvc.problemdetails.enabled=true` 1 sorban aktiválja a teljes Spring Boot 3.4 alkalmazásban.",
        "en": "`spring.mvc.problemdetails.enabled=true` activates RFC 9457 error formatting across Spring Boot 3.4.",
        "zh": "一行 `spring.mvc.problemdetails.enabled=true` 即可全站启用标准错误格式。"
      }
    }
  },
  {
    "id": "java-27",
    "num": 27,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Modern Spring `RestClient` & Időkorlátok",
      "en": "Modern Spring `RestClient` & Strict Timeouts",
      "zh": "现代 Spring `RestClient` 与严格超时控制"
    },
    "summary": {
      "hu": "A `RestTemplate` modern, fluent utódja virtuális szálakra optimalizálva.",
      "en": "The modern fluent successor to `RestTemplate`, purpose-built for Virtual Threads.",
      "zh": "面向虚拟线程打造的现代流式 HTTP 客户端，全面取代 `RestTemplate`。"
    },
    "agenticNote": {
      "hu": "Mindig állíts be `connectTimeout` és `readTimeout` értéket a `ClientHttpRequestFactory`-n, hogy egy lógó API ne akassza meg az ágenst!",
      "en": "Always configure explicit `connectTimeout` and `readTimeout` on `RestClient`'s request factory!",
      "zh": "务必为 `RestClient` 配置明确的 `connectTimeout` 与 `readTimeout`，防止上游卡死！"
    },
    "code": "import java.time.Duration;\n\npublic class Main {\n    public static void main(String[] args) {\n        Duration connect = Duration.ofSeconds(3);\n        Duration read = Duration.ofSeconds(10);\n        System.out.println(\"RestClient configured: connect=\" + connect.toSeconds() + \"s read=\" + read.toSeconds() + \"s\");\n    }\n}",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "connect",
            "v": "3s timeout"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `RestClient` fluent `.get().uri(...).retrieve().body(MyRecord.class)` API-t nyújt.",
          "en": "`RestClient` provides a fluent `.get().uri(...).retrieve().body(MyRecord.class)` API.",
          "zh": "`RestClient` 提供优雅的流式 `.get().uri(...).retrieve().body(...)` 接口。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "read",
            "v": "10s timeout"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `.onStatus(HttpStatusCode::isError, ...)` tisztán kezeli a 4xx/5xx hibákat.",
          "en": "`.onStatus(HttpStatusCode::isError, ...)` maps HTTP 4xx/5xx responses cleanly.",
          "zh": "`.onStatus(...)` 优雅处理 4xx/5xx 异常状态码。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "Loom",
            "v": "Virtual-Thread ideal"
          }
        ],
        "out": [
          "RestClient configured: connect=3s read=10s"
        ],
        "explain": {
          "hu": "Virtuális szálakkal együtt kiváltja a bonyolult `WebClient` reaktív láncokat!",
          "en": "Paired with Virtual Threads, replaces complex reactive `WebClient` chains cleanly!",
          "zh": "搭配虚拟线程即可告别晦涩的响应式 `WebClient` 嵌套链！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik a Spring Framework 6 / Spring Boot 3.4 modern, fluent szinkron HTTP kliense virtuális szálakhoz?",
        "en": "What is Spring Boot 3.4's modern fluent HTTP client tailored for Virtual Threads?",
        "zh": "Spring Boot 3.4 面向虚拟线程的现代流式 HTTP 客户端是什么？"
      },
      "opts": [
        {
          "hu": "`RestClient`",
          "en": "`RestClient`",
          "zh": "`RestClient`"
        },
        {
          "hu": "`HttpURLConnection`",
          "en": "`HttpURLConnection`",
          "zh": "`HttpURLConnection`"
        },
        {
          "hu": "`Socket` kézi olvasással",
          "en": "Manual raw `Socket`",
          "zh": "手写裸 `Socket`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `RestClient` a Spring AI belső HTTP hívásait is hajtja.",
        "en": "`RestClient` even powers Spring AI's built-in LLM API clients under the hood.",
        "zh": "`RestClient` 同样是 Spring AI 底层调用各大模型 API 的默认引擎。"
      }
    }
  }
];
