import Link from 'next/link';
import Head from 'next/head';
import { useEffect, useState } from 'react';

const PATHS = {"home": "<path d=\"M3 10.5 12 3l9 7.5V21H3z\"/>", "ppl": "<circle cx=\"9\" cy=\"8\" r=\"3.5\"/><path d=\"M2.5 20c0-3.5 3-6 6.5-6s6.5 2.5 6.5 6M16 4.5a3.5 3.5 0 0 1 0 7M18 14c2 .8 3.5 2.8 3.5 6\"/>", "card": "<rect x=\"2.5\" y=\"5\" width=\"19\" height=\"14\" rx=\"3\"/><path d=\"M2.5 10h19\"/>", "set": "<path d=\"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>", "send": "<path d=\"M22 2 11 13M22 2l-7 20-4-9-9-4z\"/>", "ap": "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 3a9 9 0 0 0 0 18z\"/>", "eye": "<path d=\"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>", "eyeoff": "<path d=\"M3 3l18 18M10.6 6.1A9.8 9.8 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 4M6.6 6.6A17 17 0 0 0 2 12s3.5 7 10 7a9.7 9.7 0 0 0 4-.9M9.9 9.9a3 3 0 0 0 4.2 4.2\"/>", "bell": "<path d=\"M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 21h4\"/>", "x": "<path d=\"M6 6l12 12M18 6 6 18\"/>", "swap": "<path d=\"M4 8h14l-3-3M20 16H6l3 3\"/>", "dl": "<path d=\"M12 4v11M7 11l5 5 5-5M5 20h14\"/>", "req": "<path d=\"M18 6 7 17M7 8v9h9\"/>", "dots": "<circle cx=\"5\" cy=\"12\" r=\"1.2\"/><circle cx=\"12\" cy=\"12\" r=\"1.2\"/><circle cx=\"19\" cy=\"12\" r=\"1.2\"/>", "euro": "<path d=\"M4 10h12M4 14h9M19 6a7.7 7.7 0 0 0-5.2-2A7.9 7.9 0 0 0 6 12c0 4.4 3.5 8 7.8 8 2 0 3.8-.8 5.2-2\"/>", "dollar": "<path d=\"M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6\"/>"};

export function Icon({ name, size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: PATHS[name] }} />
  );
}

export function Mark({ size = 104, outer = 'var(--ac)', inner = 'var(--tx)' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <path d="M4.5 99V45.5a45.5 45.5 0 0 1 91 0V99L82 92V45.5a32 32 0 0 0-64 0V92z" fill={outer} />
      <path d="M27 87.5V46a22.9 22.9 0 0 1 45.8 0v41.3L61.3 81V46a11.3 11.3 0 0 0-22.6 0v35.7z" fill={inner} />
      <path d="M38.7 66 49.5 63V75L44 80l-5.3 1z" fill={outer} />
    </svg>
  );
}

const TABS = [
  { id: 'home', href: '/dashboard', label: 'Home' },
  { id: 'ppl', href: '/recipients', label: 'Recipients' },
  { id: 'send', href: '/send', label: 'Send money' },
  { id: 'card', href: '/cards', label: 'Cards' },
  { id: 'set', href: '/profile', label: 'Profile and settings' },
];

export function Nav({ active }) {
  return (
    <nav className="nv" aria-label="Main">
      {TABS.map((t) => (
        <Link key={t.id} href={t.href} aria-label={t.label} className={t.id === 'send' ? 'f' : t.id === active ? 'on' : ''}>
          <Icon name={t.id} />
        </Link>
      ))}
    </nav>
  );
}

export function TabScreen({ title, active, children }) {
  return (
    <div className="s">
      <Head><title>{title} · AvenPay</title></Head>
      <main className="m">{children}</main>
      <Nav active={active} />
    </div>
  );
}

export function ThemeRow() {
  const [theme, setTheme] = useState('dark');
  useEffect(() => {
    setTheme(document.documentElement.getAttribute('data-theme') || 'dark');
  }, []);
  function toggle() {
    const next = theme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('avenpay-theme', next); } catch (e) {}
    setTheme(next);
  }
  return (
    <button type="button" className="row" onClick={toggle}>
      <span style={{ color: 'var(--mu)' }}><Icon name="ap" size={20} /></span>
      <div className="g">
        <div className="t">Appearance</div>
        <div className="mu">{theme === 'light' ? 'Light' : 'Dark'}</div>
      </div>
      <span className="ch">›</span>
    </button>
  );
}

export function TxRows({ items }) {
  return items.map((t) => (
    <div className="row" key={t.id}>
      <div className="av">{t.i}</div>
      <div className="g">
        <div className="t">{t.n}</div>
        <div className="mu">{t.sub}</div>
      </div>
      <div className="t" style={{ color: t.in ? 'var(--ac)' : 'var(--tx)' }}>{t.amt}</div>
    </div>
  ));
}
