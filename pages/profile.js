import Link from 'next/link';
import { TabScreen, ThemeRow } from '../components';

export default function Profile() {
  return (
    <TabScreen title="Profile and settings" active="set">
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:"6px",paddingTop:"4px"}}>
      <div className="av" style={{width:"84px",height:"84px",fontSize:"26px"}}>AB<span className="bd" style={{width:"24px",height:"24px",right:"0",bottom:"0",background:"var(--cd)",border:"1px solid var(--ln)"}}>
        </span>
      </div>
      <div className="mu">@abenl_20</div>
      <h1 style={{fontSize:"20px",letterSpacing:".04em",marginTop:"4px"}}>ABENEZER BERHANU</h1>
      <div style={{padding:"5px 14px",borderRadius:"14px",background:"var(--cd)",border:"1px solid var(--ln)",fontSize:"12px",fontWeight:"600"}}>Personal Account</div>
    </div>
<p className="lb">Your account</p>
    <div className="card" style={{marginTop:"-6px"}}>
      <Link className="row" href="/profile">
        <span style={{color:"var(--mu)"}}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 6h16v12H4zM4 7l8 6 8-6" />
          </svg>
        </span>
        <div className="g">
          <div className="t">Inbox</div>
        </div>
        <span className="ch">›</span>
      </Link>
      <Link className="row" href="/profile">
        <span style={{color:"var(--mu)"}}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="8" r="4" />
            <path d="M4 21c0-4 3.5-7 8-7s8 3 8 7" />
          </svg>
        </span>
        <div className="g">
          <div className="t">Your profile</div>
          <div className="mu">View your personal details</div>
        </div>
        <span className="ch">›</span>
      </Link>
      <Link className="row" href="/profile">
        <span style={{color:"var(--mu)"}}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M6 3h9l4 4v14H6zM9 12h7M9 16h7" />
          </svg>
        </span>
        <div className="g">
          <div className="t">Statements</div>
          <div className="mu">Download or share your account statements</div>
        </div>
        <span className="ch">›</span>
      </Link>
    </div>
<p className="lb">Preferences</p>
    <div className="card" style={{marginTop:"-6px"}}>
      <Link className="row" href="/profile">
        <span style={{color:"var(--mu)"}}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z" />
          </svg>
        </span>
        <div className="g">
          <div className="t">Security and privacy</div>
          <div className="mu">Change your security and privacy settings</div>
        </div>
        <span className="ch">›</span>
      </Link>
      <ThemeRow />
      <Link className="row" href="/profile">
        <span style={{color:"var(--mu)"}}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 21h4" />
          </svg>
        </span>
        <div className="g">
          <div className="t">Notifications</div>
          <div className="mu">On</div>
        </div>
        <span className="ch">›</span>
      </Link>
    </div>
<p className="lb">Actions and agreements</p>
    <div className="card" style={{marginTop:"-6px"}}>
      <Link className="row" href="/profile">
        <span style={{color:"var(--mu)"}}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M6 3h9l4 4v14H6zM9 12h7M9 16h7" />
          </svg>
        </span>
        <div className="g">
          <div className="t">Terms of service</div>
        </div>
        <span className="ch">›</span>
      </Link>
      <Link className="row" href="/profile">
        <span style={{color:"var(--mu)"}}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="5" y="11" width="14" height="10" rx="2" />
            <path d="M8 11V8a4 4 0 0 1 8 0v3" />
          </svg>
        </span>
        <div className="g">
          <div className="t">Privacy policy</div>
        </div>
        <span className="ch">›</span>
      </Link>
      <Link className="row" href="/profile">
        <span style={{color:"var(--mu)"}}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />
          </svg>
        </span>
        <div className="g">
          <div className="t">Rate us</div>
          <div className="mu">Tell us what you think</div>
        </div>
        <span className="ch">›</span>
      </Link>
      <Link className="row" href="/profile">
        <span style={{color:"var(--mu)"}}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M9 4H5v16h4M16 8l4 4-4 4M20 12H9" />
          </svg>
        </span>
        <div className="g">
          <div className="t">Log out</div>
        </div>
        <span className="ch">›</span>
      </Link>
      <Link className="row" href="/profile">
        <span style={{color:"var(--danger)"}}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 3 2.5 20h19zM12 10v4.5M12 17.5v.1" />
          </svg>
        </span>
        <div className="g">
          <div className="t" style={{color:"var(--danger)"}}>Delete account</div>
          <div className="mu">Permanently delete your account</div>
        </div>
        <span className="ch">›</span>
      </Link>
    </div>
    <div style={{height:"100px",flex:"none"}}>
    </div>
    </TabScreen>
  );
}
