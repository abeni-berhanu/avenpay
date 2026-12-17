import Link from 'next/link';
import { TabScreen } from '../components';

export default function Recipients() {
  return (
    <TabScreen title="Recipients" active="ppl">
    <div style={{display:"flex",justifyContent:"flex-end"}}>
      <Link className="add" href="/send">+ Add</Link>
    </div>
<h1 style={{fontSize:"30px"}}>Recipients</h1>
    <div className="srch" style={{gap:"10px",color:"var(--mu)"}}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="11" cy="11" r="7" />
        <path d="M20 20l-4-4" />
      </svg>
      <span>Search recipients... (abenezer)</span>
    </div>
    <p className="lb" style={{color:"var(--mu)"}}>All</p>
    <div style={{marginTop:"-8px"}}>
      <Link className="row" style={{minHeight:"68px",padding:"10px 4px"}} href="/send">
        <div className="av" style={{width:"44px",height:"44px"}}>AB<span className="bd" style={{background:"var(--badge-telebirr)"}}>
          </span>
        </div>
        <div className="g">
          <div className="t" style={{fontSize:"15px"}}>Abenezer Berhanu Gebresenbet</div>
          <div className="mu" style={{fontSize:"13px"}}>Telebirr account ••3359</div>
        </div>
        <span className="ch">›</span>
      </Link>
      <Link className="row" style={{minHeight:"68px",padding:"10px 4px"}} href="/send">
        <div className="av" style={{width:"44px",height:"44px"}}>AB<span className="bd" style={{background:"var(--badge-cbe)"}}>
          </span>
        </div>
        <div className="g">
          <div className="t" style={{fontSize:"15px"}}>Abenezer Berhanu Gebresenbet</div>
          <div className="mu" style={{fontSize:"13px"}}>CBE • 1000206681</div>
        </div>
        <span className="ch">›</span>
      </Link>
      <Link className="row" style={{minHeight:"68px",padding:"10px 4px"}} href="/send">
        <div className="av" style={{width:"44px",height:"44px"}}>LM<span className="bd" style={{background:"var(--badge-intl)"}}>
          </span>
        </div>
        <div className="g">
          <div className="t" style={{fontSize:"15px"}}>Lisa M.</div>
          <div className="mu" style={{fontSize:"13px"}}>London</div>
        </div>
        <span className="ch">›</span>
      </Link>
    </div>
    </TabScreen>
  );
}
