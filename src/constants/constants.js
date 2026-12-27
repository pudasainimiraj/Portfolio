// All the text a visitor reads comes from this file.
// Facts come from Miraj's CV (October 2026). Lines marked TODO still need input.

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

// Prefix a public/ asset path with the GitHub Pages base path.
export const asset = (path) => `${basePath}${path}`;

export const site = {
  name: 'Miraj Pudasaini',
  location: 'London',
  url: 'https://miraj.com.np',
  title: 'Miraj Pudasaini | AI engineer in London',
  description:
    'AI engineer in London. RAG agents and hybrid search over financial time series, and the data pipelines that feed them. Projects with measured results, experience and CV.',
  email: 'pudasainimiraj@outlook.com',
  github: 'https://github.com/pudasainimiraj',
  linkedin: 'https://www.linkedin.com/in/miraj-pudasaini-77aa65153/',
  // The PDF lives at public/Miraj-Pudasaini-CV.pdf.
  cv: '/Miraj-Pudasaini-CV.pdf',
  availability: 'Open to AI engineer roles',
};

// The sections of the page, in order, for the header, the footer and the bar on phones.
export const sections = [
  { id: 'projects', name: 'Projects' },
  { id: 'skills', name: 'Skills' },
  { id: 'experience', name: 'Experience' },
  { id: 'contact', name: 'Contact' },
];

export const hero = {
  // Confirm this wording. Pattern: "AI engineer in London. I build [what] for [whom]."
  headline:
    'AI engineer in London. I build RAG agents and hybrid search over financial time series, and the data pipelines that feed them.',
  body:
    'At I Tech Care I run the Airflow and Databricks pipelines that load market data into Azure, and I ship RAG agents over EODHD tickers and a BM25 and embedding search across millions of series. Before that, two years building Zola Analytics’ macro data platform.',
};

// The live search in the hero calls ContextTrace, my retrieval service over GitHub discussions.
export const live = {
  api: 'https://contexttrace.contexttrace.workers.dev',
  demo: 'https://pudasainimiraj.github.io/ContextTrace',
  placeholder: 'Why does the queue stop after one task fails?',
  caption:
    'ContextTrace is my retrieval service over GitHub issues and pull requests. Hit@3 0.65 and thread Hit@5 0.95 on a frozen 25-question set; the keyword baseline scores 0.05.',
  evaluation: 'https://github.com/pudasainimiraj/ContextTrace/blob/main/docs/EVALUATION.md',
  // The answers come from the evaluation run of that day; see src/data/recordedAnswers.json.
  recorded: 'These answers were recorded on 15 October 2026.',
};

// Texts of the project pictures.
export const projectFigures = {
  // public/images/moumentela-phone.webp, captured from the live app on 26 December 2026.
  moumentela: 'The start page of the Moumentela app on a phone. Opens the live demo.',
  // public/images/contexttrace-demo.webp, captured on 27 December 2026 from the live interface with the
  // recorded answer q10 of src/data/recordedAnswers.json, because the service did not answer.
  contextTrace: {
    description:
      'The search page of ContextTrace. Below the question stand the passages that it found, each with its thread, its author and a link to GitHub.',
    caption: 'The search page of the app, with an answer recorded on 15 October 2026',
  },
  // public/images/lob-m-e-book.webp, captured on 26 December 2026 from a local run of commit 618b71b.
  lobBook: {
    description: 'The order book page of lob-m-e. It lists the best prices to buy and to sell, each with its quantity.',
    caption: 'The order book page of the app, with demo orders',
  },
  openAq: {
    // The soft hyphen lets the last name break where its column is too narrow.
    labels: ['OpenAQ API', 'Airflow DAGs', 'Repository and unit of work', 'Postgre\u00adSQL'],
    description:
      'Measurements from the OpenAQ API go through Airflow DAGs and a repository and unit-of-work layer into PostgreSQL.',
  },
  tweets: {
    caption: 'A sample of 100 tweets, read one by one',
    description: 'A sample of 100 tweets on one topic. Each tweet is read in turn.',
  },
};

// The drawing of the two paths through ContextTrace. Each label is one or two lines.
export const retrievalPath = {
  title: 'How a comment becomes an answer',
  description:
    'Index: a comment from GitHub goes through Cloudflare Queues, becomes an embedding with Workers AI, and is stored in Supabase pgvector. Ask: a question becomes an embedding with the same model, and the nearest passages come back, each with a link to its source.',
  labels: {
    source: ['GitHub issues and', 'pull requests'],
    queue: ['Cloudflare Queues'],
    embed: ['Workers AI', 'embeddings'],
    question: ['A question'],
    embedQuestion: ['The same', 'model'],
    field: ['Supabase pgvector'],
    passages: ['Passages with', 'their source'],
  },
};

// The figure in the ContextTrace card. It reads src/data/evaluation.json.
export const threshold = {
  title: 'When should ContextTrace refuse to answer?',
  intro:
    'Each mark is the best score of one recorded question. Move the line: below it, ContextTrace gives no answer.',
  answerable: '20 questions that the discussions answer',
  unanswerable: '5 questions that they do not answer',
  slider: 'Refuse below this score',
  hint: 'Point at a mark to read its question.',
  // The service shows nothing below 0.70 and marks an answer as weak below 0.80.
  today: 0.7,
  presets: [
    { at: 0.7, text: 'Today: 0.70' },
    { at: 0.8, text: 'Weak below: 0.80' },
    { at: 0.813, text: 'Refuse all five: 0.813' },
  ],
  table: 'Show the 25 questions as a table',
  source:
    'Recorded on 15 October 2026. The line is explored on the same 25 questions, so this is not a tuned result.',
};

export const cta = {
  line: 'Hiring an AI engineer who ships retrieval systems with evals, and the pipelines behind them?',
  button: 'Email me',
};

export const projects = [
  {
    title: 'Moumentela',
    tagline: 'An AI app that keeps goals alive between work sessions · In development',
    description:
      'People rarely drop a goal because they lack a plan. They lose the thread between one session and the next. You name a goal, answer a few one-tap questions and choose how often you want to hear about it. The app then sends small, specific nudges: a useful fact, a quick check or one tiny step. AI stays off until you turn it on.',
    // A project with steps gets a full-width card. Six steps fill the grid at every width.
    steps: [
      {
        name: 'Queue',
        text: 'The free host sleeps when idle, so there is no background worker. Each piece of AI work waits as a row in a PostgreSQL queue.',
      },
      {
        name: 'Lease',
        text: 'When you open the app, your request claims one piece of work under a 120-second lease. No two requests run the same piece, and work that a crash cut off runs again when the lease ends.',
      },
      {
        name: 'Workflow',
        text: 'LangGraph runs a short, bounded workflow that asks a question, writes a nudge or scores an answer. Code picks the route and the purpose of each nudge. The model does not.',
      },
      {
        name: 'Model call',
        text: 'Gemini drafts the text from the facts you confirmed. Before each call, the server checks your AI consent, your daily limit and the limit for the whole app. It refuses to start if paid AI usage is enabled.',
      },
      {
        name: 'Quality gate',
        text: 'Fixed rules, not a second model, check every AI-written nudge. They block pressure, generic encouragement, repeats, unverified claims and anything not grounded in your facts. A draft that fails is stored with its reasons and never shown.',
      },
      {
        name: 'Approval',
        text: 'Your tap on an answer is the approval. The server checks a digest of the exact value you saw, and a database constraint rejects a confirmed fact without one. Row-level security covers all 29 tables of user data.',
      },
    ],
    // The real routes through the steps above (0 is Queue); see docs/sequence.md in the repo.
    passes: [
      {
        name: 'A question',
        stops: [
          { step: 0, text: 'You name a goal. The work to ask a question about it waits in the queue.' },
          { step: 1, text: 'You open the app. Your request takes the work under a lease.' },
          { step: 2, text: 'The workflow asks the model for a question about the goal.' },
          { step: 3, text: 'The server checks your consent and the limits. Then the model writes the question.' },
          { step: 5, text: 'You tap an answer. The tap confirms the fact, and the next nudge can use it.' },
        ],
      },
      {
        name: 'A draft that fails',
        stops: [
          { step: 0, text: 'A nudge is due. It waits in the queue.' },
          { step: 1, text: 'Your next visit takes the work under a lease.' },
          { step: 2, text: 'The workflow reads the facts that you confirmed.' },
          { step: 3, text: 'The model writes one draft.' },
          { step: 4, outcome: 'refused', text: 'The gate refuses the draft. It is stored with its reasons, and you get no nudge.' },
        ],
      },
      {
        name: 'A draft that passes',
        stops: [
          { step: 0, text: 'The next nudge is due. It waits in the queue.' },
          { step: 1, text: 'Your next visit takes the work under a lease.' },
          { step: 2, text: 'The workflow reads the facts that you confirmed.' },
          { step: 3, text: 'The model writes one draft.' },
          { step: 4, outcome: 'passed', text: 'The draft passes every rule, and you get the nudge.' },
        ],
      },
    ],
    // Measured on 2026-12-22 on a local copy with the limits of the free plan; see docs/evidence/ig-31-2026-12-22.md in the repo.
    metric:
      'Load test: 20 new users in the same second with no errors, and 39 seconds for the slowest first question (simulated free hosting plan, stand-in model). About 600 automated tests, and CI blocks a change if any of 30 scripted AI scenarios fails.',
    tags: ['Python', 'FastAPI', 'LangGraph', 'PostgreSQL', 'Supabase', 'Gemini', 'MCP', 'React', 'TypeScript', 'Tailwind CSS', 'PWA'],
    // The repo is private.
    code: '',
    demo: 'https://moumentela.contexttrace.workers.dev/',
  },
  {
    title: 'ContextTrace',
    tagline: 'Semantic search over GitHub discussions',
    description:
      'A retrieval service that answers questions about a repository with passages linked to the source issue or pull request comment. An incremental, idempotent ETL on Cloudflare Queues with deterministic passage ids and content hashes feeds Workers AI embeddings into Supabase pgvector. The whole service runs on free tiers with budget ledgers, job leases and retries, and a 4 to 6x cut in transform CPU.',
    // Measured on 2026-10-15 against the live service; see docs/EVALUATION.md in the repo.
    metric: 'Hit@3 0.65 and thread Hit@5 0.95 on a frozen 25-question set; keyword baseline 0.05',
    tags: ['TypeScript', 'React', 'Cloudflare Workers', 'Workers AI', 'Supabase', 'pgvector'],
    code: 'https://github.com/pudasainimiraj/ContextTrace',
    demo: 'https://pudasainimiraj.github.io/ContextTrace/',
  },
  {
    title: 'lob-m-e',
    tagline: 'A limit order book and matching engine in C++20 · Showcase, not a live venue',
    description:
      'Matches buy and sell orders by best price, then by arrival time. A bounded queue feeds a single-threaded core that keeps every price as an integer. No report leaves before its order is in the event log. When the process is killed under load, no acknowledged order is lost. The operations layer stays at the edges, away from the matching: read-only MCP tools for AI agents, BM25 document search with a quality gate in CI, and an approval queue where a second person must approve an action before it runs.',
    // Measured on 2026-12-24; see the two reports in docs/benchmarks/ in the repo.
    metric:
      'Core only: p50 125 ns and p99 542 ns per command. End to end: p50 38.9 µs at 100,000 commands a second. Balanced mix on an Apple M2 in normal use, build of 24 December 2026. A second book, built on an array, cut the core time per command by 11 to 20% in three order mixes but showed no gain end to end, so the engine runs the sorted map.',
    tags: ['C++20', 'CMake', 'Python', 'MCP', 'React', 'TypeScript', 'WebSocket', 'Docker', 'Kafka'],
    code: 'https://github.com/ProfMiraj/lob-m-e',
    demo: '',
  },
  {
    title: 'OpenAQ Data Platform',
    tagline: 'ETL platform for live air-quality data',
    description:
      'Airflow DAGs pull measurements from the OpenAQ API into PostgreSQL through a repository and unit-of-work layer, with pytest coverage and a Docker Compose stack for the whole platform.',
    // TODO: one measured result, for example records loaded per run or pipeline run time.
    metric: '',
    tags: ['Python', 'Airflow', 'PostgreSQL', 'Docker', 'pytest'],
    code: 'https://github.com/pudasainimiraj/OpenAQDataPlatform',
    demo: '',
  },
  {
    title: 'Frameprov',
    tagline: 'Sentiment over live tweets',
    description:
      'Pulls tweets on a chosen topic through the Twitter API and scores how many of a 100-tweet sample speak positively about it, using NLTK.',
    // TODO: a measured result, or replace this project with newer LLM, RAG or agent work.
    metric: '',
    tags: ['Python', 'NLTK', 'Twitter API'],
    code: 'https://github.com/pudasainimiraj/frameprov',
    demo: '',
  },
];

export const experience = [
  {
    title: 'Forward Deployed Full-stack Engineer',
    company: 'I Tech Care',
    period: 'June 2025 – present',
    stack: ['Airflow', 'Python', 'SQL', 'Databricks', 'Spark', 'Azure'],
    bullets: [
      'Design and run Airflow pipelines with Databricks and Spark connectors that load prices and market tickers from major stock exchanges into Azure Data Lake Storage.',
      'Built vertical AI agents that run RAG over EODHD time-series tickers to automate financial market analysis.',
      'Led a hybrid BM25 and Titan-embedding search over millions of financial series, gated on nDCG@10 and P@12.',
      'Deployed data infrastructure for quality analysis and ingestion that raised the data team’s productivity by 40%.',
    ],
  },
  {
    title: 'Data Engineer',
    company: 'Zola Analytics',
    period: 'Feb 2023 – May 2025',
    stack: ['Dagster', 'Python', 'Pandas', 'SQL', 'TimescaleDB', 'Neo4j', 'Snowflake', 'AWS'],
    bullets: [
      'Replaced Excel workflows with Dagster and Python pipelines, raising ingestion frequency by 60% and improving monitoring and alerting across the data process by 80%.',
      'Built API clients that migrated the OECD, IMF, BIS and FRED databases into a dimensional time-series model on the Zola data platform.',
      'Optimised the Python, SQLAlchemy, Neo4j and TimescaleDB platform, cutting transaction time by 70% and the monthly AWS storage bill.',
      'Worked with the ML and AI team to design and deploy an agentic LLM that runs RAG over macro time series to create charts automatically.',
    ],
  },
  {
    title: 'Full-stack Software Engineer',
    company: 'Green Codes',
    period: 'April 2019 – June 2020',
    stack: ['Java', 'Spring Boot', 'Node.js', 'React', 'Next.js', 'AWS'],
    bullets: [
      'Modernised a legacy Java CRM to Node.js, React and Next.js, making the CRM and dev tools 12% faster.',
      'Moved the AWS CI/CD pipeline to serverless, cutting its operating cost by 20%.',
      'Tuned SQL queries so user retrieval used 20% less database resources.',
    ],
  },
];

export const education = [
  {
    degree: 'MSc Computer Science (Upper Second Class)',
    school: 'York St John University, London',
    period: '2021 – 2023',
    // Grades, months and places: docs/cv/cv.html.
    grade: 'Upper Second Class, 69.6%',
    // TODO: the modules and the final project.
    bullets: ['Awarded an Upper Second Class with 69.6%.', 'From February 2021 to February 2023, in London.'],
  },
  {
    degree: 'BSc (Hons) Computer Science (First Class)',
    school: 'University of Wolverhampton at Herald College, Kathmandu',
    period: '2017 – 2020',
    grade: 'First Class with Honours, 75.8%',
    // TODO: the modules and the final project.
    bullets: ['Awarded a First Class with Honours with 75.8%.', 'From September 2017 to July 2020, in Kathmandu, Nepal.'],
  },
];

// The months of the two degrees, for the bars of the timeline only. Source: docs/cv/cv.html.
export const studyMonths = {
  'MSc Computer Science': 'Feb 2021 – Feb 2023',
  'BSc (Hons) Computer Science': 'Sept 2017 – July 2020',
};

export const skills = [
  {
    group: 'AI and ML',
    items: [
      'RAG agents',
      'Hybrid search',
      'BM25',
      'Embeddings',
      'Titan',
      'Workers AI',
      'pgvector',
      'Retrieval evals',
      'nDCG@10',
      'Hit@k',
      'MRR',
      'LLM APIs',
      'LangGraph',
      'MCP',
      'Gemini',
      'NLTK',
    ],
  },
  {
    group: 'Data',
    items: [
      'Python',
      'SQL',
      'Airflow',
      'Dagster',
      'Databricks',
      'Spark',
      'Azure',
      'AWS',
      'Snowflake',
      'PostgreSQL',
      'TimescaleDB',
      'Neo4j',
      'Pandas',
      'SQLAlchemy',
      'Kafka',
      'ETL',
      'Data modelling',
      'Azure Data Lake',
    ],
  },
  {
    group: 'Software',
    items: [
      'TypeScript',
      'React',
      'Next.js',
      'Node.js',
      'Java',
      'Spring Boot',
      'Docker',
      'Cloudflare Workers',
      'Supabase',
      'Serverless CI/CD',
      'FastAPI',
      'C++20',
      'CMake',
      'WebSocket',
      'Tailwind CSS',
      'PWA',
      'pytest',
      'Cloudflare Queues',
      'Twitter API',
    ],
  },
];
