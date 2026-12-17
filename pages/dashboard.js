import { useEffect, useState } from 'react';
import Link from 'next/link';
import { TabScreen, Icon, TxRows } from '../components';
import { TRANSACTIONS } from '../data';

const ACTIONS = [
  { icon: 'send', label: 'Send', href: '/send' },
  { icon: 'dl', label: 'Add Money', href: '/dashboard' },
  { icon: 'req', label: 'Request', href: '/dashboard' },
  { icon: 'dots', label: 'More', href: '/dashboard' },
];
const QUICK = [
  { i: 'AB', n: 'Abenezer B.' },
  { i: 'LM', n: 'Lisa M.' },
  { i: 'DK', n: 'Daniel K.' },
];

export default function Dashboard() {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    try { setHidden(localStorage.getItem('avenpay-hide') === '1'); } catch (e) {}
  }, []);
  function toggle() {
    const next = !hidden;
    setHidden(next);
    try { localStorage.setItem('avenpay-hide', next ? '1' : '0'); } catch (e) {}
  }

  return (
    <TabScreen title="Dashboard" active="home">
      <div className="topbar">
        <Link className="av" href="/profile" aria-label="Profile">AB</Link>
        <div className="topbar-right">
          <button type="button" className="invite">Invite</button>
          <button type="button" className="iconbtn" onClick={toggle} aria-pressed={hidden} aria-label={hidden ? 'Show balances' : 'Hide balances'}>
            <Icon name={hidden ? 'eyeoff' : 'eye'} size={20} />
          </button>
          <button type="button" className="iconbtn" aria-label="Notifications">
            <Icon name="bell" size={20} />
          </button>
        </div>
      </div>

      <div className="card balance" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '24px', position: 'relative', overflow: 'hidden' }}>
        <svg width="170" height="170" viewBox="0 0 100 100" fill="none" style={{ position: 'absolute', right: '-24px', top: '8px', opacity: '.07' }} aria-hidden="true">
          <path d="M4.5 99V45.5a45.5 45.5 0 0 1 91 0V99L82 92V45.5a32 32 0 0 0-64 0V92z" fill="var(--bal-tx)" />
          <path d="M27 87.5V46a22.9 22.9 0 0 1 45.8 0v41.3L61.3 81V46a11.3 11.3 0 0 0-22.6 0v35.7z" fill="var(--bal-tx)" />
          <path d="M38.7 66 49.5 63V75L44 80l-5.3 1z" fill="var(--bal-tx)" />
        </svg>
        <div>
          <div className="mu">Your Balance (ETB)</div>
          <div className="sora" style={{ fontSize: '26px', fontWeight: '700', marginTop: '4px' }}>
            {hidden ? '••••••' : '128,450.00'} <span style={{ fontSize: '13px', color: 'var(--bal-mu)' }}>ETB</span>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,minmax(0,1fr))', gap: '8px', textAlign: 'center' }}>
          {ACTIONS.map((a) => (
            <Link key={a.label} href={a.href} style={{ textDecoration: 'none', color: 'var(--tx)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
              <span className="ic"><Icon name={a.icon} size={20} /></span>
              <span className="mu">{a.label}</span>
            </Link>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <p className="lb">My Wallets</p>
        <Link className="chip" href="/dashboard" aria-label="Exchange currencies">
          <Icon name="swap" size={16} />Exchange
        </Link>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: '14px', marginTop: '-10px' }}>
        <div className="card" style={{ padding: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span className="coin" style={{ background: 'var(--eur)' }}><Icon name="euro" size={16} /></span>
            <span className="mu">EUR</span>
          </div>
          <div className="t" style={{ marginTop: '10px', fontSize: '17px' }}>{hidden ? '€••••' : '€1,240.50'}</div>
        </div>
        <div className="card" style={{ padding: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span className="coin" style={{ background: 'var(--usd)' }}><Icon name="dollar" size={16} /></span>
            <span className="mu">USD</span>
          </div>
          <div className="t" style={{ marginTop: '10px', fontSize: '17px' }}>{hidden ? '$•••' : '$310.00'}</div>
        </div>
      </div>

      <p className="lb">Quick Send</p>
      <div style={{ display: 'flex', justifyContent: 'flex-start', gap: '14px', marginTop: '-10px' }}>
        {QUICK.map((q) => (
          <div key={q.n} className="qs-item">
            <div className="av qs">{q.i}</div>
            <span className="mu">{q.n}</span>
          </div>
        ))}
        <div className="qs-item">
          <Link className="av qs" href="/send" aria-label="New recipient">+</Link>
          <span className="mu">New</span>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <p className="lb">Recent transactions</p>
        <Link href="/transactions" style={{ color: 'var(--ac)', fontSize: '13px', fontWeight: '600', textDecoration: 'none' }}>See all</Link>
      </div>
      <div className="card" style={{ marginTop: '-10px' }}>
        <TxRows items={TRANSACTIONS.slice(0, 5)} />
      </div>
    </TabScreen>
  );
}
