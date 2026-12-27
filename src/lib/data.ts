export const LINKS = {
  github: "https://github.com/AarnavNoble",
  linkedin: "https://linkedin.com/in/aarnav-noble",
  email: "anoble@uwaterloo.ca",
  resume: "/AarnavNoble-Resume.pdf",
};

type Role = { company: string; detail: string; role: string; period: string; bullets: string[] };

export const EXPERIENCE: Role[] = [
  {
    company: "The Prompting Company",
    detail: "San Francisco, CA",
    role: "Member of Technical Staff Intern",
    period: "Jan 2027 – Apr 2027",
    bullets: [],
  },
  {
    company: "AethexAI",
    detail: "Voice AI infrastructure · San Francisco, CA",
    role: "Member of Technical Staff Intern",
    period: "Jan 2026 – Apr 2026",
    bullets: [
      "Owned the public API and Python SDK end to end: 100+ endpoints, including control of calls already in progress",
      "Ran the production AWS/EKS platform on Kubernetes, Terraform, and CI/CD at 500+ pods, with KEDA autoscaling that pre-warms GPU workers when a call connects instead of waiting out a 5-minute cold start",
      "Held streaming latency under 500ms at 75+ concurrent calls on a platform taking 15K+ calls a day",
      "Built eval infrastructure for the voice agent: an LLM judge scoring 270 real calls, Langfuse tracing, and a TTS pipeline gated on the results",
      "Designed a 5-phase interrupt state machine across 3 transports that removed the failures behind roughly 80% of interrupts",
      "Rebuilt agent RAG for launch with thread-safe ingestion, dedup across turns, and grounding over 10K+ chunks",
      "Replaced manual regression checks with a Monte Carlo and WebRTC call simulator that runs 1,400 scripted calls",
    ],
  },
  {
    company: "Environment and Climate Change Canada",
    detail: "Burlington, Ontario",
    role: "AI/ML Developer",
    period: "May 2025 – Aug 2025",
    bullets: [
      "Designed and trained a PyTorch GNN, 4 message-passing layers over a 10K+ node basin graph",
      "Beat gradient-boosted baselines by 85%, replacing hand-built spatial features with learned graph structure",
      "Ruled out spatial overfitting with region-holdout cross-validation and a 100+ run hyperparameter sweep",
      "Extended usable output 5x by generating forecasts at graph nodes with no observed data",
      "Engineered 50+ spatial-temporal features and cut a full run from hours to minutes by vectorizing and parallelizing",
      "Led ML on a 6-person research team from architecture to eval, presenting results toward a publication",
    ],
  },
  {
    company: "Toronto Transit Commission",
    detail: "Toronto, Ontario",
    role: "Software Engineering Intern",
    period: "Sep 2024 – Dec 2024",
    bullets: [
      "Built config-as-code deployment that holds a 10K+ device fleet to one declared software state",
      "Automated zero-touch bare-metal provisioning over network boot and Bash, roughly halving setup time per device",
      "Wrote staged patch and driver rollouts across 2K+ machines that retry failed hosts automatically",
    ],
  },
  {
    company: "Ontario Chamber of Commerce",
    detail: "Toronto, Ontario",
    role: "Software Developer",
    period: "Jan 2024 – Apr 2024",
    bullets: [
      "Built 10+ reusable React storefront components with schema-driven settings that non-developers edit in a visual editor",
      "Wrote a Dockerized Go service on Kubernetes that feeds external data into 15+ Shopify Metaobject types bound to live content",
      "Locked down the embedded app with session-token auth, scoped OAuth, and HMAC verification on every webhook",
    ],
  },
];

export const OPEN_SOURCE = [
  {
    project: "vLLM AIBrix",
    detail: "vLLM's Kubernetes control plane for LLM serving: routing, autoscaling, KV cache",
    role: "Top-10 contributor",
    link: "https://github.com/vllm-project/aibrix/pulls?q=is%3Apr+author%3AAarnavNoble",
    color: "#E8A33D",
    tags: ["Go", "Kubernetes", "Redis", "Prometheus"],
    bullets: [
      "Moved prefill/decode admission ahead of the prefill leg, so a burst against a full decode pod runs 1 GPU prefill instead of 16 that get thrown away",
      "Made the KPA autoscaler keep its panic state between reconciles, so a traffic spike holds peak capacity for up to 180s instead of none",
      "Aged stale pods out of the prefix-cache index, so routing stops favouring pods that already evicted the matching KV cache",
      "Fixed least-latency routing ignoring queue time, and streamed requests being metered and closed out on their first usage chunk instead of their last",
      "Plus fixes to autoscaler status reporting, per-autoscaler state cleanup, and annotation validation",
    ],
  },
  {
    project: "FastMCP",
    detail: "Python framework for building MCP servers and clients",
    role: "Contributor",
    link: "https://github.com/PrefectHQ/fastmcp/pulls?q=is%3Apr+author%3AAarnavNoble",
    color: "#34d399",
    tags: ["Python", "MCP", "OpenAPI", "JSON Schema"],
    bullets: [
      "Fixes to OpenAPI-to-tool schema generation: readOnly properties and shared references",
      "Proxies now pass prompt argument titles and the client's sampling result through unchanged",
    ],
  },
  {
    project: "e2e",
    detail: "Testing framework for web, mobile and desktop that mixes precise locators with plain-language steps",
    role: "Contributor",
    link: "https://github.com/e2e-inc/e2e/pulls?q=is%3Apr+author%3AAarnavNoble",
    color: "#60a5fa",
    tags: ["TypeScript", "AI agents", "Testing"],
    bullets: [
      "Stopped Bedrock rate limits being misread as context overflows, which made the agent shrink its history and fail with the wrong error",
      "Counted step parameters in the agent's observation budget, so steps with large params stay under the input token limit",
      "Kept binary tool output, and any secrets inside it, out of AI trace files",
      "Plus fixes to JSON answer parsing and to durations, cache share and code spans in reports",
    ],
  },
  {
    project: "TraceRoot",
    detail: "Open-source platform for tracing and improving AI agents",
    role: "Contributor",
    link: "https://github.com/traceroot-ai/traceroot/pulls?q=is%3Apr+author%3AAarnavNoble",
    color: "#f472b6",
    tags: ["Python", "OpenTelemetry", "LLM observability"],
    bullets: [
      "Closed a retention gap that left expired span inputs and outputs readable when a trace's root span never arrived",
      "Stopped a malformed reasoning-token attribute from hiding a valid count on the same span",
      "Kept raw exception text, which could expose an internal host, out of browser-facing auth errors",
    ],
  },
];

export const EDUCATION = {
  school: "University of Waterloo",
  degree: "B.ASc. Honours Computer Engineering",
  period: "Sep 2023 – Apr 2028 (expected)",
  location: "Waterloo, Ontario",
  courses: [
    "Operating Systems",
    "Computer Architecture",
    "Compilers",
    "Databases",
    "Computer Networks",
    "Data Structures & Algorithms",
    "Concurrency",
    "Probability & Statistics",
  ],
};

const PROJECTS_RAW = [
  {
    slug: "roam",
    name: "Roam",
    short: "Plans a day you can actually walk, with places that actually exist.",
    highlights: [
      "A new trip went from 41 seconds to 18, and a repeat takes 2",
      "Kept working through 36 injected failures across 5 services",
      "74% fewer tokens, because the model only writes the prose",
    ],
    description:
      "The first thing I decided was that the language model would never make up an address. A ranker picks real places, a solver puts them in order, and the model only writes the description. If the model or the map service goes down, you still get a trip.",
    github: "https://github.com/AarnavNoble/roam",
    demo: "https://aarnavnoble-roam.hf.space/",
    stack: ["Python", "FastAPI", "LightGBM", "OR-Tools", "FAISS", "PostgreSQL", "OpenTelemetry", "sentence-transformers", "Groq", "React Native"],
    pipeline: [
      {
        step: "RAG Retrieval",
        tech: "FAISS + sentence-transformers",
        detail: "Pulls in tips from Wikivoyage and Reddit trip reports.",
      },
      {
        step: "POI Fetch",
        tech: "Overpass API (OpenStreetMap)",
        detail: "Pulls real places from OpenStreetMap, and falls back to a saved copy if every server is down.",
      },
      {
        step: "Preference Ranking",
        tech: "LightGBM LambdaRank",
        detail: "Scores each place against what you like. The build fails if it stops beating plain similarity.",
      },
      {
        step: "Route Optimization",
        tech: "OR-Tools",
        detail: "Finds the best order from where you start, with each stop at a sensible time of day.",
      },
      {
        step: "LLM Writing",
        tech: "Groq · model failover",
        detail: "Describes the finished route. If no model answers, you get plain text and the same trip.",
      },
      {
        step: "Trip Editing",
        tech: "tool-calling agent",
        detail: "Takes requests like \"swap the museum for a park\", and can only add places it actually found.",
      },
    ],
    sampleOutput: {
      label: "Sample output: Tokyo, 2 days, walking, food + history",
      days: [
        {
          day: "Day 1",
          stops: [
            { time: "09:00", name: "Senso-ji Temple", area: "Asakusa", note: "Arrive early to beat crowds. One of Tokyo's oldest temples." },
            { time: "10:30", name: "Nakamise-dori", area: "Asakusa", note: "Street market leading to the temple gate. Ningyoyaki and sembei." },
            { time: "12:30", name: "Tsukiji Outer Market", area: "Chuo", note: "Fresh sushi, tamagoyaki, street food. Inner market moved to Toyosu." },
            { time: "15:00", name: "teamLab Borderless", area: "Azabudai", note: "Digital art museum. Book in advance." },
          ],
        },
        {
          day: "Day 2",
          stops: [
            { time: "08:30", name: "Meiji Jingu", area: "Harajuku", note: "Forest shrine dedicated to Emperor Meiji. Quiet in the morning." },
            { time: "11:00", name: "Takeshita Street", area: "Harajuku", note: "Crepes and Harajuku fashion." },
            { time: "13:30", name: "Ramen Nagi", area: "Shinjuku", note: "Niboshi (dried sardine) broth, rich and savoury." },
            { time: "15:30", name: "Shinjuku Gyoen", area: "Shinjuku", note: "Large national garden. Good for an afternoon walk." },
          ],
        },
      ],
    },
  },
  {
    slug: "llm-engine",
    name: "LLM Engine",
    short: "An LLM inference server I wrote from scratch in C++ and CUDA.",
    highlights: [
      "First token 53x sooner than static batching on an A40",
      "KV cache slots 99% used, up from 55%",
      "8 hand-written CUDA kernels, and no PyTorch at runtime",
    ],
    description:
      "I got tired of using language models without knowing what goes on inside one, so I wrote the server myself, down to the GPU kernels. Every layer had to match PyTorch before I made anything faster. My first rewrite of the attention kernel came out 1.33x slower. After some tuning, it was 1.62x faster.",
    github: "https://github.com/AarnavNoble/llm-engine",
    demo: null,
    stack: ["C++17", "CUDA", "cuBLAS", "CMake", "Catch2", "Prometheus", "Docker", "Helm", "KEDA"],
    pipeline: [
      {
        step: "Model Loading",
        tech: "safetensors + tokenizer.json",
        detail: "Reads the weights and tokenizer files directly.",
      },
      {
        step: "Paged KV Cache",
        tech: "16-token blocks + block tables",
        detail: "Hands out memory in small blocks, so a prompt only takes what it uses.",
      },
      {
        step: "Continuous Batching",
        tech: "iteration-level scheduler",
        detail: "Lets requests join and leave a running batch at every step.",
      },
      {
        step: "Prefix Caching",
        tech: "chained block hashes",
        detail: "Requests with the same opening share it. First token comes 14.4x sooner on a shared system prompt.",
      },
      {
        step: "CUDA Backend",
        tech: "hand-written kernels + cuBLAS",
        detail: "Keeps the whole forward pass on the GPU, checked against the CPU version.",
      },
      {
        step: "Streaming API",
        tech: "OpenAI-compatible SSE",
        detail: "Works with any OpenAI client, and says so when it's too busy.",
      },
      {
        step: "Deploy & Metrics",
        tech: "Prometheus + Helm + KEDA",
        detail: "Exports live metrics and scales on how long the queue is.",
      },
    ],
    sampleOutput: {
      label: "Measured results (Qwen2.5-0.5B, hardware named per row)",
      steps: [
        { label: "Correctness", value: "argmax identical to Hugging Face on 22 prompts, all 24 layers checked; CUDA gated against the CPU path" },
        { label: "KV slot utilization", value: "99.0% paged vs. 54.8% contiguous (hardware independent)" },
        { label: "Continuous vs. static batching", value: "53x faster TTFT p50 · 1.37x tokens/s (A40)" },
        { label: "Prefix caching", value: "14.4x faster TTFT p50 on a shared 512-token system prompt (A40)" },
        { label: "GQA-shared attention kernel", value: "1.62x faster kernel · 1.27x tokens/s end to end (A40)" },
        { label: "Chunked prefill", value: "11.8x shorter worst decode stall on CPU · 1.3x on an A40" },
      ],
    },
  },
  {
    slug: "dothraki-asr",
    name: "Dothraki ASR",
    short: "Speech recognition for a language invented for Game of Thrones.",
    description:
      "Dothraki has a 4,000-word dictionary and no speech data to train on. So I let Whisper mishear it, then matched the sounds of its nonsense to real Dothraki words. It hears \"hash ya dot rat check\" and works back to \"Hash yer dothrae chek?\", or \"Are you riding well?\"",
    github: "https://github.com/AarnavNoble/dothraki-asr",
    demo: null,
    stack: ["Python", "mlx-whisper", "Demucs", "espeak-ng", "gruut", "Next.js", "wavesurfer.js"],
    pipeline: [
      {
        step: "Vocal Isolation",
        tech: "Demucs",
        detail: "Strips the music and sound effects out of the scene.",
      },
      {
        step: "Zero-Shot ASR",
        tech: "mlx-whisper",
        detail: "Writes down what it thinks it heard, having never heard Dothraki.",
      },
      {
        step: "IPA Conversion",
        tech: "espeak-ng + gruut",
        detail: "Turns that guess into phonetic symbols, so spelling stops mattering.",
      },
      {
        step: "Phoneme Matching",
        tech: "custom engine",
        detail: "Finds the Dothraki words that sound closest.",
      },
      {
        step: "Translation",
        tech: "lexicon lookup",
        detail: "Looks the words up in the Dothraki dictionary.",
      },
    ],
    sampleOutput: {
      label: "Sample trace: \"Hash yer dothrae chek?\"",
      steps: [
        { label: "Scene audio", value: "raw GoT scene with music and SFX" },
        { label: "After Demucs", value: "isolated vocal stem" },
        { label: "Whisper output", value: "\"hash ya dot rat check\"" },
        { label: "IPA", value: "/hæʃ jɑː dɒt ɹæt tʃɛk/" },
        { label: "Dothraki match", value: "hash · yer · dothrae · chek" },
        { label: "Translation", value: "\"Are you riding well?\"" },
      ],
    },
  },
  {
    slug: "vestige",
    name: "Vestige",
    short: "Records everything an AI agent does, so a bad run can be replayed and kept as a test.",
    highlights: [
      "30K+ spans a second, and none lost when ClickHouse went down",
      "A 50-span failure replays in under 5 seconds",
      "Zero model calls per replay",
    ],
    description:
      "Agents fail quietly. Someone edits a prompt, a reply changes, and nobody notices until a customer does. A friend and I built Vestige to record every model and tool call, so a failed run can be replayed exactly, with no live model and no cost. The next change that breaks it fails a test before it merges.",
    github: null,
    demo: "https://vestigeapp.vercel.app/",
    stack: ["Python", "Go", "TypeScript", "Next.js", "OpenTelemetry", "ClickHouse", "PostgreSQL", "Docker"],
    pipeline: [
      {
        step: "Capture",
        tech: "OpenTelemetry SDK",
        detail: "Records every model call, tool call and hidden HTTP request.",
      },
      {
        step: "Ingest",
        tech: "Go + ClickHouse",
        detail: "A Go service batches spans into ClickHouse, with a write-ahead log to ride out outages.",
      },
      {
        step: "Promote",
        tech: "content-hashed fixtures",
        detail: "Freezes any recorded run into a test, with each response saved by hash.",
      },
      {
        step: "Replay",
        tech: "pg-boss worker + Docker sandbox",
        detail: "Runs the agent again in a sandbox with no network, fed only the saved responses.",
      },
      {
        step: "Diff & gate",
        tech: "GitHub Actions + LLM judge",
        detail: "Blocks the pull request if a test regresses. An LLM judge explains the change but never passes it.",
      },
    ],
    sampleOutput: {
      label: "Sample regression: synthesizer prompt edit",
      steps: [
        { label: "Original trace", value: "refund_request → \"Refund of $50 has been issued.\"" },
        { label: "Promoted to test", value: "fixture manifest frozen, 3 spans" },
        { label: "Prompt edited", value: "+\"Always end with a poem about logistics.\"" },
        { label: "Replay (0 API calls)", value: "reruns against recorded fixtures only" },
        { label: "Diff detected", value: "reply now ends in unsolicited verse" },
        { label: "CI check", value: "✕ merge blocked" },
      ],
    },
  },
  {
    slug: "flame-forecaster",
    name: "Flame Forecaster",
    short: "Predicts how much land an Alberta wildfire will burn.",
    description:
      "Four of us built this for an Ernst & Young hackathon, using about 22,900 Alberta fire records. Linear models did worse than guessing the average, so we worked through the alternatives until a tuned XGBoost model cut mean squared error by about 97%.",
    github: "https://github.com/pandya-aditya/Flame_Forecaster",
    demo: null,
    stack: ["Python", "pandas", "NumPy", "scikit-learn", "XGBoost", "seaborn"],
    pipeline: [
      {
        step: "Data Cleaning",
        tech: "pandas + z-score filtering",
        detail: "Drops the extreme outliers from about 22,900 fire records.",
      },
      {
        step: "Regional Analysis",
        tech: "pandas + seaborn",
        detail: "Maps which regions are most exposed to severe fires.",
      },
      {
        step: "Feature Engineering",
        tech: "NumPy + datetime",
        detail: "Works out how long each fire burned and how fast it spread.",
      },
      {
        step: "Model Benchmarking",
        tech: "scikit-learn",
        detail: "Compares linear models, SVR, Random Forest and Kernel Ridge.",
      },
      {
        step: "Final Model",
        tech: "XGBoost",
        detail: "Predicts the final burned area from spread rate and duration.",
      },
    ],
    sampleOutput: {
      label: "Model sweep: linear baseline vs. tuned XGBoost",
      steps: [
        { label: "Linear baseline", value: "R² = -0.14 · MSE ≈ 4.28M ha²" },
        { label: "Outlier removal", value: "z-score filtering, |z| > 2" },
        { label: "Non-linear sweep", value: "SVR, Random Forest, Kernel Ridge" },
        { label: "Final model (XGBoost)", value: "6-fold × 3-repeat CV · MSE ≈ 110.9K ha²" },
        { label: "Improvement", value: "~97% MSE reduction vs. linear baseline" },
      ],
    },
  },
  {
    slug: "oeb-rate-case-agent",
    name: "OEB Rate-Case Agent",
    short: "Ask why Ontario power rates are going up, and get the exact page that explains it.",
    highlights: [
      "18 of 20 held-out answers cited the same section the utility did",
      "0 citations to pages it never opened",
      "Right section in the top 5 for 68% of questions, against 16% by chance",
    ],
    description:
      "When a utility wants to charge more, it files thousands of pages explaining why. I loaded two full cases, 41,867 pages in all, and built an agent that has to cite a page it actually opened or say the evidence isn't there. I graded it on questions the utility had already answered on the record.",
    github: "https://github.com/AarnavNoble/oeb-rate-case-agent",
    demo: null,
    stack: ["Python", "Temporal", "PostgreSQL", "pgvector", "FastAPI", "MCP", "Claude Code", "sentence-transformers", "PyMuPDF", "Next.js"],
    pipeline: [
      {
        step: "Crawl",
        tech: "OEB RDS JSON API",
        detail: "Downloads every filing politely, and catches the ones the regulator's site silently cuts short.",
      },
      {
        step: "Ingestion",
        tech: "Temporal workflows",
        detail: "Runs one workflow per document, so a crash or re-run skips whatever is already done.",
      },
      {
        step: "Parse & Chunk",
        tech: "PyMuPDF + pdfplumber",
        detail: "Splits pages by heading and turns each page header into its citation.",
      },
      {
        step: "Retrieval",
        tech: "full-text · vector · hybrid (RRF)",
        detail: "Combines keyword and vector search, and collapses the copies utilities re-file.",
      },
      {
        step: "Cited Agent",
        tech: "Claude Code headless + MCP",
        detail: "Can only search, open pages and run read-only SQL. Every claim needs a citation.",
      },
      {
        step: "Figure Check",
        tech: "source panel",
        detail: "Warns you when a claim's numbers aren't on the page it cites.",
      },
      {
        step: "Evaluation",
        tech: "interrogatory-based IR eval",
        detail: "Tests on 470 real questions, with the utility's answers kept out of the index.",
      },
    ],
    sampleOutput: {
      label: "Eval results (EB-2023-0195, section/schedule level)",
      steps: [
        { label: "Corpus", value: "340 PDFs · 41,867 pages · 2 cases" },
        { label: "Recall@5", value: "0.68 vector · 0.66 hybrid · 0.54 full-text · 0.16 random" },
        { label: "Leakage ablation", value: "answer in top 5 for 66% of questions without the evidence-only filter" },
        { label: "Agent citations", value: "18/20 cite a section the utility cited · 0 pages never retrieved" },
        { label: "Judge", value: "19/20 correct or partially correct" },
      ],
    },
  },
  {
    slug: "script-assignment",
    name: "Script Assignment",
    short: "Hands out recording scripts to hundreds of people without giving the same one out twice.",
    highlights: [
      "0 scripts handed out twice across 7,267 leases",
      "A local Whisper check catches 90% of wrong readings",
      "Only 3% of takes need a person to listen",
    ],
    description:
      "Picture hundreds of people recording scripts in their browsers, any of whom can close the tab without a word. Here every script is on a 10-minute lease. Stop checking in and it goes back in the pile. Come back after someone else has taken it, and your old claim is refused. I tested it with 300 simulated contributors behaving badly.",
    github: "https://github.com/AarnavNoble/script-assignment",
    demo: null,
    stack: ["TypeScript", "Next.js", "PostgreSQL", "S3 / MinIO", "whisper.cpp", "Vitest", "Docker"],
    pipeline: [
      {
        step: "Claim",
        tech: "FOR UPDATE SKIP LOCKED",
        detail: "One atomic Postgres query picks a free script, so two people never grab the same one.",
      },
      {
        step: "Heartbeat & Expiry",
        tech: "lease_expires_at + Postgres now()",
        detail: "The browser checks in every 30 seconds. Miss enough and the lease runs out.",
      },
      {
        step: "Fencing",
        tech: "claim token",
        detail: "Each claim has its own token, so a stale tab can't touch a script that has moved on.",
      },
      {
        step: "Upload & Submit",
        tech: "presigned PUT + partial unique indexes",
        detail: "Audio goes straight to storage, and submitting twice still makes one recording.",
      },
      {
        step: "Automatic QA",
        tech: "whisper.cpp + audio checks",
        detail: "Checks the sound, then transcribes it to confirm the right sentence was read.",
      },
      {
        step: "Ops & Simulation",
        tech: "/ops lease timeline + 300-contributor sim",
        detail: "Shows every lease on a live timeline, and simulates a crowd at 60x speed.",
      },
    ],
    sampleOutput: {
      label: "Simulation: 300 contributors, 3 simulated hours (seed 42)",
      steps: [
        { label: "Handed out twice", value: "0 of 7,267 leases" },
        { label: "Refresh / second tab", value: "465 of 465 / 292 of 292 got the same script back" },
        { label: "Double submit", value: "241 of 241 produced exactly one recording" },
        { label: "Vanished tab", value: "script claimable again 10.0 min after the last heartbeat" },
        { label: "Capacity", value: "~57 claims/s at p95 under 50 ms on one Node process + one Postgres" },
      ],
    },
  },
  {
    slug: "interrupt-lab",
    name: "Interrupt Lab",
    short: "A voice agent you can cut off mid-sentence.",
    highlights: [
      "A cough doesn't count: 300 ms of sound and a real word, or the bot keeps talking",
      "Remembers only the words you actually heard",
      "No backend, no API key, and no mic needed",
    ],
    description:
      "Talk over a voice bot and things get weird. It drops your first words, or remembers saying things you never heard. Interrupt Lab runs the whole conversation through one state machine, so every awkward ordering has a name and a test. Try it in the browser and watch each decision as it happens.",
    github: "https://github.com/AarnavNoble/interrupt-lab",
    demo: "https://interrupt-lab.netlify.app",
    stack: ["TypeScript", "Vite", "Vitest", "Web Speech API"],
    pipeline: [
      {
        step: "Events In",
        tech: "speech recognition + speechSynthesis",
        detail: "Turns everything from the mic, the voice and the reply into plain events, handled one at a time.",
      },
      {
        step: "Reducer",
        tech: "(state, event) → { state, effects, transition }",
        detail: "Makes every decision in one pure function, so tricky orderings are just unit tests.",
      },
      {
        step: "Overlap & Noise Gate",
        tech: "300 ms gate",
        detail: "Keeps the bot talking until it's sure you meant to interrupt.",
      },
      {
        step: "Interrupt",
        tech: "delivered-only history",
        detail: "Cuts the bot's memory at the last word it actually said.",
      },
      {
        step: "Stale Checks",
        tech: "turn ids",
        detail: "Throws out late events from replies that are already over.",
      },
    ],
    sampleOutput: {
      label: "One interrupt, event by event",
      steps: [
        { label: "START", value: "opener_requested → processing" },
        { label: "BOT_CHUNK", value: "reply_started → bot_speaking" },
        { label: "USER_SPEECH_START", value: "overlap_began → overlap, noise gate started" },
        { label: "USER_TRANSCRIPT", value: "\"wait\" buffered before the gate" },
        { label: "NOISE_GATE_ELAPSED", value: "interrupt_confirmed → user_speaking, voice stopped" },
        { label: "USER_SPEECH_END", value: "user_turn_ended → processing, history holds delivered text only" },
      ],
    },
  },
];

// Display order: Vestige is the flagship and leads, then the newer agent and
// systems projects ahead of the older ones.
const PROJECT_ORDER = [
  "vestige",
  "oeb-rate-case-agent",
  "script-assignment",
  "interrupt-lab",
  "llm-engine",
  "roam",
  "dothraki-asr",
  "flame-forecaster",
];
export const PROJECTS = PROJECT_ORDER.map(
  (slug) => PROJECTS_RAW.find((p) => p.slug === slug)!,
);
