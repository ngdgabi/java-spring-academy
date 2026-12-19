window.ACADEMY_BLUEPRINTS = [
  {
    "id": "java-bp-mcp",
    "tag": "MCP SERVER",
    "tier": "free",
    "title": {
      "hu": "Spring Boot 3.4 & Spring AI MCP Szerver (`banner=off`)",
      "en": "Spring Boot 3.4 & Spring AI MCP Server",
      "zh": "Spring Boot 3.4 与 Spring AI MCP 服务器"
    },
    "summary": {
      "hu": "`@Tool` bean-ek publikálása MCP-n keresztül tiszta `System.err` naplózással és `Optional` kezeléssel.",
      "en": "Expose Spring `@Tool` beans via MCP with `banner-mode=off`, `System.err` logs, and `Optional` safety.",
      "zh": "通过 Spring AI 暴露 `@Tool` Bean，规范关闭 Banner、`System.err` 日志与 `Optional` 空安全。"
    },
    "manifest": "<project>\n  <modelVersion>4.0.0</modelVersion>\n  <parent>\n    <groupId>org.springframework.boot</groupId>\n    <artifactId>spring-boot-starter-parent</artifactId>\n    <version>3.4.3</version>\n  </parent>\n  <groupId>io.ngd</groupId>\n  <artifactId>spring-mcp-agent</artifactId>\n  <properties><java.version>23</java.version></properties>\n</project>",
    "code": "package io.ngd.agent;\n\nimport java.util.Comparator;\nimport java.util.List;\nimport java.util.Optional;\n\npublic class AgentController {\n    public record Station(String name, Optional<Integer> temp) {\n        boolean isOnline() { return temp.isPresent(); }\n    }\n\n    // @Tool(description = \"Find the warmest online station without turning Optional.empty() into 0C\")\n    public String warmestStation(List<Station> stations) {\n        System.err.println(\"{\\\"event\\\":\\\"mcp_tool\\\",\\\"tool\\\":\\\"warmest_station\\\"}\");\n        return stations.stream()\n                .filter(Station::isOnline)\n                .sorted(Comparator.comparingInt((Station s) -> s.temp().orElseThrow()).reversed()\n                        .thenComparing(Station::name))\n                .findFirst()\n                .map(w -> w.name() + \": \" + w.temp().orElseThrow() + \"C\")\n                .orElse(\"NO_ACTIVE_SENSORS\");\n    }\n}",
    "agentsMd": "# AGENTS.md — Java 23 & Spring Boot 3.4 MCP Server\n- Verify every edit with: mvn -q test\n- Set spring.main.banner-mode=off and route all Logback output to System.err.\n- Handle Optional.empty() explicitly; never call .orElse(0) before ranking temperatures.",
    "flow": {
      "hu": [
        "1. IDE JSON-RPC `tools/call` kérést küld `stdin`-en (`banner-mode=off`)",
        "2. Jackson (`FAIL_ON_UNKNOWN_PROPERTIES`) validálja a Java `record` bemenetet",
        "3. `@Tool` metódus fut virtuális szálon, `Optional.empty()` kiszűrve",
        "4. SLF4J napló `System.err`-re, JSON-RPC válasz `System.out`-ra + `flush()`"
      ],
      "en": [
        "1. Host sends JSON-RPC `tools/call` over `stdin` (`banner-mode=off`)",
        "2. Strict Jackson validates input into a Java `record`",
        "3. `@Tool` executes on a Virtual Thread, filtering `Optional.empty()` cleanly",
        "4. Logs route to `System.err`; JSON-RPC replies on `System.out` + `flush()`"
      ],
      "zh": [
        "1. 宿主经 `stdin` 发送 JSON-RPC `tools/call`（已关闭 Banner）",
        "2. 严格 Jackson 校验并反序列化为 Java `record`",
        "3. `@Tool` 在虚拟线程运行，安全过滤 `Optional.empty()`",
        "4. 日志写往 `System.err`，纯净响应经 `System.out` 并立即 `flush()`"
      ]
    }
  },
  {
    "id": "java-bp-react",
    "tag": "REACT LOOP",
    "tier": "free",
    "title": {
      "hu": "Spring AI `ChatClient` + Virtual Threads ReAct Ágens",
      "en": "Spring AI `ChatClient` & Loom ReAct Agent",
      "zh": "Spring AI `ChatClient` 与虚拟线程 ReAct 智能体"
    },
    "summary": {
      "hu": "Korlátozott lépésszámú, `sealed interface` állapotgépes Spring AI ágensciklus.",
      "en": "Bounded Spring AI reasoning loop modeled with Java 23 `sealed` outcomes.",
      "zh": "基于 Java 23 `sealed` 状态机与步数护栏的 Spring AI ReAct 闭环。"
    },
    "manifest": "<project>\n  <properties><java.version>23</java.version><spring-ai.version>1.0.0-M6</spring-ai.version></properties>\n  <dependencies>\n    <dependency><groupId>org.springframework.ai</groupId><artifactId>spring-ai-openai-spring-boot-starter</artifactId></dependency>\n  </dependencies>\n</project>",
    "code": "package io.ngd.agent;\n\nimport java.util.Map;\nimport java.util.function.Function;\n\npublic final class ReActAgent {\n    public sealed interface StepResult permits Done, Failed {}\n    public record Done(String answer) implements StepResult {}\n    public record Failed(String reason) implements StepResult {}\n\n    private final Map<String, Function<String, String>> tools;\n    public ReActAgent(Map<String, Function<String, String>> tools) { this.tools = Map.copyOf(tools); }\n\n    public StepResult run(String goal, int maxSteps) {\n        for (int step = 1; step <= maxSteps; step++) {\n            if (Thread.currentThread().isInterrupted()) return new Failed(\"interrupted\");\n            var fn = tools.get(\"weather\");\n            if (fn != null) return new Done(\"[step \" + step + \"] \" + fn.apply(goal));\n        }\n        return new Failed(\"budget exhausted\");\n    }\n}",
    "agentsMd": "# AGENTS.md — Spring AI ReAct Agent\n- Use constructor injection (private final) and Map.copyOf for tool registries.\n- Always check Thread.currentThread().isInterrupted() and enforce maxSteps <= 8.",
    "flow": {
      "hu": [
        "1. Virtuális szál + megszakítás-figyelés (`isInterrupted()`)",
        "2. Spring AI `ChatClient` + `Advisor` kontextus összeállítás",
        "3. Zárt `Map.copyOf` allowlist eszköz végrehajtása",
        "4. Kimerítő `sealed` eredmény (`Done | Failed`) visszatérés"
      ],
      "en": [
        "1. Run on Virtual Thread checking `isInterrupted()`",
        "2. Assemble context via Spring AI `ChatClient` + `Advisor`",
        "3. Dispatch allowlisted tool from immutable `Map.copyOf`",
        "4. Return exhaustive `sealed` result (`Done | Failed`)"
      ],
      "zh": [
        "1. 在虚拟线程中运行并检测中断标志",
        "2. 经 Spring AI `ChatClient` 与 `Advisor` 组装上下文",
        "3. 从不可变 `Map.copyOf` 调度白名单工具",
        "4. 返回穷举密封类型结果（`Done | Failed`）"
      ]
    }
  },
  {
    "id": "java-bp-heal",
    "tag": "SELF-HEALING",
    "tier": "free",
    "title": {
      "hu": "`./mvnw -q test` Önjavító CI Hurok",
      "en": "`./mvnw -q test` Self-Healing Verification Loop",
      "zh": "`./mvnw -q test` 自愈验证闭环"
    },
    "summary": {
      "hu": "Shell-mentes `ProcessBuilder` verifikáció JUnit 5 és `javac` hibavisszacsatolással.",
      "en": "Shell-free `ProcessBuilder` verifier feeding `javac` and JUnit 5 failures back for repair.",
      "zh": "无 Shell 的 `ProcessBuilder` 执行器，回传编译与 JUnit 5 报错实现自愈。"
    },
    "manifest": "<project>\n  <properties><java.version>23</java.version><maven.compiler.parameters>true</maven.compiler.parameters></properties>\n</project>",
    "code": "package io.ngd.agent;\n\nimport java.io.IOException;\nimport java.util.List;\nimport java.util.concurrent.TimeUnit;\n\npublic final class MavenGate {\n    public record GateOutcome(boolean ok, String log) {}\n\n    public GateOutcome verify() throws IOException, InterruptedException {\n        var pb = new ProcessBuilder(List.of(\"mvn\", \"-q\", \"test\"));\n        pb.environment().remove(\"OPENAI_API_KEY\");\n        pb.redirectErrorStream(true);\n        Process p = pb.start();\n        String out = new String(p.getInputStream().readAllBytes());\n        boolean finished = p.waitFor(45, TimeUnit.SECONDS);\n        if (!finished) { p.destroyForcibly(); return new GateOutcome(false, \"TIMEOUT\"); }\n        return new GateOutcome(p.exitValue() == 0, out);\n    }\n}",
    "agentsMd": "# AGENTS.md — Maven Self-Healing Gate\n- Run mvn -q test after every patch.\n- Always scrub API keys from pb.environment() and enforce waitFor timeout.",
    "flow": {
      "hu": [
        "1. Patch alkalmazása",
        "2. `mvn -q test` (`javac` + JUnit 5 + `@WebMvcTest`)",
        "3. Hiba esetén pontos sor/diff visszacsatolása max 3 körben",
        "4. Exit 0 esetén PR / kiadás engedélyezése"
      ],
      "en": [
        "1. Apply agent patch in workspace",
        "2. Execute `mvn -q test` (`javac` + JUnit 5 + slices)",
        "3. Feed exact compiler/assertion errors back up to 3 rounds",
        "4. Exit 0 approves patch for merge"
      ],
      "zh": [
        "1. 在工作区应用代码补丁",
        "2. 执行 `mvn -q test` 完成编译与 JUnit 5 校验",
        "3. 失败时回传精确报错，最多自愈 3 轮",
        "4. 退出码为 0 后放行合并"
      ]
    }
  },
  {
    "id": "java-bp-rag",
    "tag": "LOCAL RAG",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Java 23 SIMD Vektor RAG & Spring AI `VectorStore`",
      "en": "[PRO] Java 23 Local Vector RAG & `VectorStore`",
      "zh": "[PRO] Java 23 本地向量 RAG 与 Spring AI `VectorStore`"
    },
    "summary": {
      "hu": "Primitív `float[]` koszinusz-keresés forráshivatkozásokkal és `pgvector` átjárhatósággal.",
      "en": "Zero-boxing `float[]` cosine Top-K retrieval aligned with Spring AI `PgVectorStore`.",
      "zh": "零装箱 `float[]` 余弦 Top-K 检索，平滑兼容 Spring AI `PgVectorStore`。"
    },
    "manifest": "<project>\n  <dependencies>\n    <dependency><groupId>org.springframework.ai</groupId><artifactId>spring-ai-pgvector-store-spring-boot-starter</artifactId></dependency>\n  </dependencies>\n</project>",
    "code": "package io.ngd.agent;\n\nimport java.util.Comparator;\nimport java.util.List;\n\npublic final class LocalRag {\n    public record Chunk(String ref, float[] vec) {}\n    public record Hit(String ref, double score) {}\n\n    public static double cosine(float[] a, float[] b) {\n        double dot = 0, na = 0, nb = 0;\n        for (int i = 0; i < a.length; i++) { dot += a[i]*b[i]; na += a[i]*a[i]; nb += b[i]*b[i]; }\n        return (na > 0 && nb > 0) ? dot / (Math.sqrt(na) * Math.sqrt(nb)) : 0.0;\n    }\n\n    public static List<Hit> topK(List<Chunk> chunks, float[] q, int k) {\n        return chunks.stream().map(c -> new Hit(c.ref(), cosine(q, c.vec())))\n                .sorted(Comparator.comparingDouble(Hit::score).reversed()).limit(k).toList();\n    }\n}",
    "agentsMd": "# AGENTS.md — Java Local RAG\n- Use primitive float[] buffers (never List<Float>) for vector math.\n- Always attach file#line citations to retrieved chunks.",
    "flow": {
      "hu": [
        "1. Kódszeletek tárolása `float[]` + `file#line` rekordban",
        "2. C2 JIT SIMD koszinusz-hasonlóság számítása",
        "3. `Comparator.comparingDouble().reversed().limit(k)`",
        "4. Hivatkozott források átadása Spring AI `ChatClient`-nek"
      ],
      "en": [
        "1. Pack embeddings as primitive `float[]` + `file#line` records",
        "2. Score via C2 JIT auto-vectorized cosine kernel",
        "3. Rank Top-K deterministically",
        "4. Ground Spring AI prompts with exact citations"
      ],
      "zh": [
        "1. 使用原生 `float[]` 与 `file#line` 记录存储向量",
        "2. 借助 HotSpot C2 JIT SIMD 算子计算余弦相似度",
        "3. 确定性排序召回 Top-K",
        "4. 携带精确行号引用注入 Spring AI 上下文"
      ]
    }
  },
  {
    "id": "java-bp-sandbox",
    "tag": "ZERO-TRUST",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Zero-Trust Java 23 & GraalVM Ágens Sandbox",
      "en": "[PRO] Zero-Trust Java 23 & GraalVM Agent Sandbox",
      "zh": "[PRO] 零信任 Java 23 与 GraalVM 智能体沙箱"
    },
    "summary": {
      "hu": "Komponens-szintű `Path.startsWith`, allowlist `ProcessBuilder` és titok-maszkoló `record`.",
      "en": "Component-wise `Path.startsWith` jail, allowlisted `ProcessBuilder`, and secret-masked records.",
      "zh": "组件级 `Path.startsWith` 牢笼、白名单 `ProcessBuilder` 与密钥掩码记录。"
    },
    "manifest": "<project>\n  <profiles><profile><id>native</id></profile></profiles>\n  <properties><java.version>23</java.version></properties>\n</project>",
    "code": "package io.ngd.agent;\n\nimport java.nio.file.Path;\nimport java.util.Set;\n\npublic final class SandboxPolicy {\n    private static final Set<String> ALLOWED_BINS = Set.of(\"mvn\", \"git\");\n\n    public static Path confine(Path root, String relative) {\n        Path base = root.toAbsolutePath().normalize();\n        Path target = base.resolve(relative).normalize();\n        if (!target.startsWith(base)) throw new SecurityException(\"Path escape blocked: \" + relative);\n        return target;\n    }\n\n    public static void assertBinaryAllowed(String bin) {\n        if (!ALLOWED_BINS.contains(bin)) throw new SecurityException(\"Binary denied: \" + bin);\n    }\n}",
    "agentsMd": "# AGENTS.md — Zero-Trust Java Sandbox\n- Always confine file paths via normalized Path.startsWith(base) (+ toRealPath for symlinks).\n- Never expose /actuator/env or log raw record apiKey fields.",
    "flow": {
      "hu": [
        "1. `Path.normalize()` + komponens-szintű `target.startsWith(base)`",
        "2. `ALLOWED_BINS` (`mvn`, `git`) szigorú ellenőrzés",
        "3. `pb.environment()` titokmentesítés + `waitFor` timeout",
        "4. GraalVM Native Image konténerben izolált futtatás"
      ],
      "en": [
        "1. Enforce normalized component-wise `target.startsWith(base)`",
        "2. Check immutable `ALLOWED_BINS` policy",
        "3. Scrub secrets from `pb.environment()` + enforce timeout",
        "4. Execute isolated inside a minimal container / Native Image"
      ],
      "zh": [
        "1. 规范化并执行组件级 `target.startsWith(base)` 边界校验",
        "2. 校验不可变 `ALLOWED_BINS` 白名单",
        "3. 从 `pb.environment()` 清除敏感密钥并设置超时",
        "4. 在精简容器与 GraalVM Native Image 中隔离运行"
      ]
    }
  }
];
