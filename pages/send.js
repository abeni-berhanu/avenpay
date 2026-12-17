import Link from 'next/link';
import Head from 'next/head';

export default function Send() {
  return (
    <div className="s">
      <Head><title>Send money · AvenPay</title></Head>
      <main className="m">
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <Link aria-label="Close" className="av" style={{width:"36px",height:"36px",background:"var(--cd)",border:"1px solid var(--ln)"}} href="/dashboard">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </Link>
        <Link className="add" href="/recipients">+ Add</Link>
      </div>
<h1 style={{fontSize:"30px",lineHeight:"1.15",marginTop:"6px"}}>Who are you<br />sending to?</h1>
      <div className="srch" style={{gap:"10px",color:"var(--mu)"}}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-4-4" />
        </svg>
        <span>Search by name, phone or bank...</span>
      </div>
      <p className="lb" style={{color:"var(--mu)"}}>All</p>
      <div style={{marginTop:"-8px"}}>
        <Link className="row" style={{minHeight:"68px",padding:"10px 4px"}} href="/send">
          <div className="av" style={{width:"44px",height:"44px"}}>AB<span className="bd" style={{background:"var(--badge-telebirr)"}}>
            </span>
          </div>
          <div className="g">
            <div className="t" style={{fontSize:"15px"}}>Abenezer Berhanu Gebresenbet</div>
            <div className="mu" style={{fontSize:"13px"}}>Telebirr account ••6309</div>
          </div>
          <span className="ch">›</span>
        </Link>
        <Link className="row" style={{minHeight:"68px",padding:"10px 4px"}} href="/send">
          <div className="av" style={{width:"44px",height:"44px"}}>AB<span className="bd" style={{background:"var(--badge-cbe)"}}>
            </span>
          </div>
          <div className="g">
            <div className="t" style={{fontSize:"15px"}}>ABENEZER BIRHANU GEBRESENBET</div>
            <div className="mu" style={{fontSize:"13px"}}>CBE • 1000530827309</div>
          </div>
          <span className="ch">›</span>
        </Link>
        <Link className="row" style={{minHeight:"68px",padding:"10px 4px"}} href="/send">
          <div className="av" style={{width:"44px",height:"44px"}}>DK<span className="bd" style={{background:"var(--badge-cbe)"}}>
            </span>
          </div>
          <div className="g">
            <div className="t" style={{fontSize:"15px"}}>Daniel K.</div>
            <div className="mu" style={{fontSize:"13px"}}>CBE • 1000432910384</div>
          </div>
          <span className="ch">›</span>
        </Link>
      </div>
      </main>
    </div>
  );
}
