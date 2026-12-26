// Words in the project texts that get a mark. A mark with a link is a citation: the link opens
// the file that proves the words, at a fixed commit, so its lines do not move. A mark without a
// link is a measured figure. The words must be in the text of constants.js, in this order.
// Moumentela has no citations, because its repo is private.
const contextTrace = 'https://github.com/pudasainimiraj/ContextTrace/blob/265a0cbc28b2433bc6d62e264a09507149fa7566';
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
