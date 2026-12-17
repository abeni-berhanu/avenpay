import Link from 'next/link';
import Head from 'next/head';
import { Icon, TxRows } from '../components';
import { TRANSACTIONS } from '../data';

export default function Transactions() {
  return (
    <div className="s">
      <Head><title>All transactions · AvenPay</title></Head>
      <main className="m">
        <div>
          <Link className="av" href="/dashboard" aria-label="Close" style={{ width: '36px', height: '36px', background: 'var(--cd)', border: '1px solid var(--ln)' }}>
            <Icon name="x" size={16} />
          </Link>
        </div>
        <h1 style={{ fontSize: '30px', lineHeight: '1.15' }}>All transactions</h1>
        <div className="card">
          <TxRows items={TRANSACTIONS} />
        </div>
      </main>
    </div>
  );
}
