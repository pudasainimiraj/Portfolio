// Words in the project texts that get a mark. A mark with a link is a citation: the link opens
// the file that proves the words, at a fixed commit, so its lines do not move. A mark without a
// link is a measured figure. The words must be in the text of constants.js, in this order.
// Moumentela has no citations, because its repo is private.
const contextTrace = 'https://github.com/pudasainimiraj/ContextTrace/blob/265a0cbc28b2433bc6d62e264a09507149fa7566';
const lob = 'https://github.com/ProfMiraj/lob-m-e/blob/618b71b4d730784334178e4b1f7146a75f235170';
const openAq = 'https://github.com/pudasainimiraj/OpenAQDataPlatform';
const openAqCommit = '9941fd66b7c35ff11bdbe8b60b990401d7c2ea58';

export const marks = {
  Moumentela: {
    metric: [{ text: '20' }, { text: '39' }, { text: '600' }, { text: '30' }],
  },
  ContextTrace: {
    description: [
      {
        text: 'incremental, idempotent ETL on Cloudflare Queues',
        file: 'ARCHITECTURE.md',
        href: `${contextTrace}/docs/ARCHITECTURE.md`,
      },
      {
        text: 'deterministic passage ids and content hashes',
        file: 'passages.ts',
        href: `${contextTrace}/worker/src/etl/passages.ts#L39`,
      },
      {
        text: 'budget ledgers',
        file: 'usage_budgets.sql',
        href: `${contextTrace}/migrations/20261014164438_usage_budgets.sql`,
      },
      {
        text: 'job leases',
        file: 'job_leases.sql',
        href: `${contextTrace}/migrations/20261012201119_job_leases.sql`,
      },
      {
        text: 'retries',
        file: 'retry_pending.sql',
        href: `${contextTrace}/migrations/20261012201615_retry_pending.sql`,
      },
    ],
    metric: [
      { text: '0.65' },
      { text: '0.95' },
      { text: 'a frozen 25-question set', file: 'EVALUATION.md', href: `${contextTrace}/docs/EVALUATION.md` },
      { text: '0.05' },
    ],
  },
  'lob-m-e': {
    description: [
      {
        text: 'No report leaves before its order is in the event log',
        file: 'test_engine.cpp',
        href: `${lob}/core/tests/test_engine.cpp`,
      },
      {
        text: 'no acknowledged order is lost',
        file: 'crash-recovery-drill.sh',
        href: `${lob}/docs/runbooks/crash-recovery-drill.sh`,
      },
      { text: 'read-only MCP tools', file: 'test_tools.py', href: `${lob}/ops/tests/test_tools.py` },
      { text: 'a quality gate in CI', file: 'eval-report.md', href: `${lob}/docs/retrieval/eval-report.md` },
      {
        text: 'a second person must approve an action before it runs',
        file: 'test_end_to_end.py',
        href: `${lob}/ops/tests/test_end_to_end.py`,
      },
    ],
    metric: [
      { text: '125' },
      { text: '542' },
      { text: '38.9' },
      {
        text: 'build of 24 December 2026',
        file: 'book-a-baseline.md',
        href: `${lob}/docs/benchmarks/2026-12-24-book-a-baseline.md`,
      },
      {
        text: 'no gain end to end',
        file: 'book-a-vs-book-b.md',
        href: `${lob}/docs/benchmarks/2026-12-24-book-a-vs-book-b.md`,
      },
    ],
  },
  'OpenAQ Data Platform': {
    description: [
      {
        text: 'Airflow DAGs',
        file: 'openaq_data_ingestion.py',
        href: `${openAq}/blob/${openAqCommit}/airflow/dags/openaq_data_ingestion.py`,
      },
      {
        text: 'repository and unit-of-work layer',
        file: 'abstract_uow.py',
        href: `${openAq}/blob/${openAqCommit}/OpenAQDataPlatform/app/unit_of_work/abstract_uow.py`,
      },
      {
        text: 'pytest coverage',
        file: 'tests',
        href: `${openAq}/tree/${openAqCommit}/OpenAQDataPlatform/tests`,
      },
    ],
  },
};
