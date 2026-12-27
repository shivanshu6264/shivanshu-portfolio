export const site = "https://shivanshu-seven.vercel.app";
export const github = "https://github.com/shivanshu6264";
export const linkedin = "https://www.linkedin.com/in/shivanshu6264/";
export const email = "tiwarishivansh2003@gmail.com";

export const projects = [
  {
    name: "CareerLens AI",
    slug: "careerlens-ai",
    repo: "careerlens-ai",
    category: "Generative AI",
    summary:
      "Compare a résumé with a job description and see which skills match, which are missing, and what to learn next.",
    stack: ["Python", "FastAPI", "Gemini", "Pydantic", "pypdf"],
    problem:
      "A job listing can mix essential skills, optional tools and soft skills in a single paragraph. A keyword search can also miss experience described only in a project.",
    solution:
      "CareerLens extracts structured information from the listing and a PDF résumé. Python then checks skill aliases and project evidence before scoring the match. Gemini suggests what to learn for the remaining gaps.",
    features: [
      [
        "PDF intake",
        "Check the file type and size, extract text with pypdf, and flag documents with no readable content.",
      ],
      [
        "Explainable scoring",
        "See the skills behind the score. Required skills contribute up to 70 points and preferred skills up to 30.",
      ],
      [
        "Learning suggestions",
        "Generate recommendations for the missing skills only when the comparison finds a gap.",
      ],
    ],
    flow: [
      ["Input", "Job text + PDF"],
      ["Extraction", "FastAPI · pypdf"],
      ["Analysis", "Gemini · Pydantic"],
      ["Matching", "Aliases + evidence"],
      ["Results", "Score + next steps"],
    ],
    note: "The score measures skill overlap. It cannot predict a hiring decision.",
  },
  {
    name: "GoldMate AI",
    slug: "goldmate-ai",
    repo: "GoldMate-AI",
    category: "Fintech simulation",
    summary:
      "Explore digital gold purchases with a chat interface, expiring quotes and recurring plans in a local simulator.",
    stack: ["Python", "FastAPI", "SQLite", "Docker", "Gemini"],
    problem:
      "“How much gold can I buy?” and “Buy gold for me” sound similar. A chat system needs to keep an enquiry separate from permission to record a purchase, even when a request is retried.",
    solution:
      "A chat request can create a preview. A separate API call must confirm the stored offer before the simulator records a purchase or activates a plan. Rules handle common commands and an optional Gemini classifier labels questions.",
    features: [
      [
        "Quote previews",
        "Use decimal arithmetic to show the simulated price, tax and weight before a five-minute quote expires.",
      ],
      [
        "Recurring plans",
        "Schedule daily, weekly or monthly instalments. A plan set for the 31st adjusts for February and returns to the 31st in March.",
      ],
      [
        "Safe retries",
        "Use request keys and database constraints to prevent duplicate ledger entries when a client resends a confirmation.",
      ],
    ],
    flow: [
      ["Request", "Chat or API"],
      ["Routing", "Intent rules"],
      ["Preview", "Quote or plan"],
      ["Consent", "Confirm offer ID"],
      ["Storage", "SQLite ledger"],
    ],
    note: "AI-assisted assessment project. All prices and transactions are simulated locally. No bank or payment service is connected.",
  },
  {
    name: "RAGScope",
    slug: "ragscope",
    repo: "ragscope",
    category: "LLM evaluation",
    summary:
      "Trace a retrieval-augmented answer back to its sources and compare how retrieval settings affect answer quality.",
    stack: ["Python", "NumPy", "Gemini", "FastAPI", "SQLite"],
    problem:
      "When a retrieval-augmented generation (RAG) system gives a poor answer, the response alone cannot tell you whether the retriever missed a passage or the model ignored it.",
    solution:
      "RAGScope records the question, retrieved passages, similarity scores and answer in one trace. A separate evaluation runner replays reviewed questions to compare different retrieval settings.",
    features: [
      [
        "Trace collection",
        "A Python decorator captures timings, token counts and errors. If the API is unavailable, it writes the trace to a local JSONL file.",
      ],
      [
        "Source checks",
        "Measure retrieval hits and context precision, then use a model to assess whether the answer is supported by the retrieved text.",
      ],
      [
        "Regression testing",
        "Compare runs retrieving four passages versus two. Review refusals, faithfulness, input tokens and latency side by side.",
      ],
    ],
    flow: [
      ["Input", "Question"],
      ["Retrieval", "Cosine similarity"],
      ["Generation", "Gemini answer"],
      ["Tracing", "Python SDK"],
      ["Storage", "FastAPI + SQLite"],
    ],
    note: "Work in progress. The evaluation runner saves versioned JSON results separately from the trace database.",
  },
] as const;
export type Project = (typeof projects)[number];
