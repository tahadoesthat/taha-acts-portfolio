import { readFile } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
let key = process.env.PADDLE_SANDBOX_API_KEY?.trim();
if (!key) {
  key = (await readFile(path.join(root, '.paddle-sandbox-key'), 'utf8')).trim();
}

const res = await fetch(
  'https://sandbox-api.paddle.com/transactions?order_by=created_at%5BDESC%5D&per_page=5',
  {
    headers: { Authorization: `Bearer ${key}`, Accept: 'application/json' },
  }
);
const json = await res.json();

if (!res.ok) {
  console.error(JSON.stringify(json, null, 2));
  process.exit(1);
}

for (const txn of json.data ?? []) {
  const items = (txn.items ?? [])
    .map(
      (item) =>
        `${item.price?.description ?? item.price?.id ?? '?'} x${item.quantity}`
    )
    .join(' + ');
  console.log(
    [
      txn.id,
      txn.status,
      `${txn.details?.totals?.total ?? '?'} ${txn.currency_code}`,
      items,
      txn.created_at,
    ].join(' | ')
  );
}
