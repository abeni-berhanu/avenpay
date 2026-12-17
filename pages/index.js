import { useEffect } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { Mark } from '../components';

export default function Splash() {
  const router = useRouter();
  useEffect(() => {
    const t = setTimeout(() => router.replace('/dashboard'), 1900);
    return () => clearTimeout(t);
  }, [router]);
  return (
    <div className="splash">
      <Head><title>AvenPay</title></Head>
      <Mark size={104} outer="var(--brand)" inner="#fff" />
      <div className="sora wm">Aven<span>Pay</span></div>
      <div className="tag">Your money. Across borders.</div>
      <div className="track"><div className="bar" /></div>
    </div>
  );
}
