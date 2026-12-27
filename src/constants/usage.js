// Where a skill was used, for the skills that no project tag or role stack names. The value is the
// proof: words from the text of that project or role in constants.js, or a public document.
export const evidence = {
  'RAG agents': {
    'I Tech Care': 'vertical AI agents that run RAG over EODHD time-series tickers',
    'Zola Analytics': 'an agentic LLM that runs RAG over macro time series',
  },
  'Hybrid search': { 'I Tech Care': 'a hybrid BM25 and Titan-embedding search' },
  BM25: {
    'lob-m-e': 'BM25 document search',
    'I Tech Care': 'a hybrid BM25 and Titan-embedding search',
  },
  Embeddings: {
    ContextTrace: 'feeds Workers AI embeddings into Supabase pgvector',
    'I Tech Care': 'a hybrid BM25 and Titan-embedding search',
  },
  Titan: { 'I Tech Care': 'a hybrid BM25 and Titan-embedding search' },
  'Retrieval evals': {
    ContextTrace: 'on a frozen 25-question set',
    'lob-m-e': 'document search with a quality gate in CI',
    'I Tech Care': 'gated on nDCG@10 and P@12',
  },
  'nDCG@10': { 'I Tech Care': 'gated on nDCG@10 and P@12' },
  'Hit@k': { ContextTrace: 'Hit@3 0.65 and thread Hit@5 0.95' },
  MRR: { ContextTrace: 'https://github.com/pudasainimiraj/ContextTrace/blob/main/docs/EVALUATION.md' },
  'LLM APIs': { Moumentela: 'Gemini drafts the text from the facts you confirmed' },
  'Serverless CI/CD': { 'Green Codes': 'Moved the AWS CI/CD pipeline to serverless' },
  SQLAlchemy: { 'Zola Analytics': 'the Python, SQLAlchemy, Neo4j and TimescaleDB platform' },
  ETL: {
    ContextTrace: 'An incremental, idempotent ETL on Cloudflare Queues',
    'OpenAQ Data Platform': 'ETL platform for live air-quality data',
  },
  'Data modelling': { 'Zola Analytics': 'a dimensional time-series model' },
  'Azure Data Lake': { 'I Tech Care': 'into Azure Data Lake Storage' },
  'Cloudflare Queues': { ContextTrace: 'ETL on Cloudflare Queues' },
};
