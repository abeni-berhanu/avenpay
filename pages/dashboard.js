import Link from 'next/link';
import { TabScreen } from '../components';

export default function Dashboard() {
  return (
    <TabScreen title="Dashboard" active="home">
    <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",minHeight:"40px"}}>
      <div style={{display:"flex",alignItems:"center",gap:"10px"}}>
        <Link className="av" href="/profile">AB</Link>
        <div style={{display:"flex",alignItems:"center",gap:"7px"}}>
          <svg width="26" height="26" viewBox="0 0 100 100" fill="none" style={{}} aria-hidden="true">
            <path d="M4.5 99V45.5a45.5 45.5 0 0 1 91 0V99L82 92V45.5a32 32 0 0 0-64 0V92z" fill="var(--ac)" />
            <path d="M27 87.5V46a22.9 22.9 0 0 1 45.8 0v41.3L61.3 81V46a11.3 11.3 0 0 0-22.6 0v35.7z" fill="var(--tx)" />
            <path d="M38.7 66 49.5 63V75L44 80l-5.3 1z" fill="var(--ac)" />
          </svg>
          <span className="sora" style={{fontSize:"19px",fontWeight:"700"}}>Aven<span style={{color:"var(--ac)"}}>Pay</span>
          </span>
        </div>
      </div>
      <div style={{display:"flex",alignItems:"center",gap:"12px"}}>
        <div style={{height:"32px",padding:"0 12px",borderRadius:"16px",background:"var(--bt)",color:"#fff",fontSize:"12px",fontWeight:"600",display:"flex",alignItems:"center"}}>Earn</div>
        <span style={{color:"var(--tx)"}}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 21h4" />
          </svg>
        </span>
      </div>
    </div>
<div className="card" style={{padding:"18px",display:"flex",flexDirection:"column",gap:"18px",position:"relative",overflow:"hidden"}}>
      <svg width="170" height="170" viewBox="0 0 100 100" fill="none" style={{position:"absolute",right:"-24px",top:"8px",opacity:".07"}} aria-hidden="true">
        <path d="M4.5 99V45.5a45.5 45.5 0 0 1 91 0V99L82 92V45.5a32 32 0 0 0-64 0V92z" fill="var(--tx)" />
        <path d="M27 87.5V46a22.9 22.9 0 0 1 45.8 0v41.3L61.3 81V46a11.3 11.3 0 0 0-22.6 0v35.7z" fill="var(--tx)" />
        <path d="M38.7 66 49.5 63V75L44 80l-5.3 1z" fill="var(--tx)" />
      </svg>
      <div>
        <div className="mu">Your Balance (ETB)</div>
        <div className="sora" style={{fontSize:"30px",fontWeight:"700",marginTop:"4px"}}>128,450.00 <span style={{fontSize:"15px",color:"var(--mu)"}}>ETB</span>
        </div>
      </div>
<div style={{display:"grid",gridTemplateColumns:"repeat(4,minmax(0,1fr))",gap:"8px",textAlign:"center"}}>
<Link style={{textDecoration:"none",color:"var(--tx)",display:"flex",flexDirection:"column",alignItems:"center",gap:"6px"}} href="/send">
          <span className="ic">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M22 2 11 13M22 2l-7 20-4-9-9-4z" />
            </svg>
          </span>
          <span className="mu">Send</span>
        </Link>
<Link style={{textDecoration:"none",color:"var(--tx)",display:"flex",flexDirection:"column",alignItems:"center",gap:"6px"}} href="/dashboard">
          <span className="ic">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 4v11M7 11l5 5 5-5M5 20h14" />
            </svg>
          </span>
          <span className="mu">Add Money</span>
        </Link>
<Link style={{textDecoration:"none",color:"var(--tx)",display:"flex",flexDirection:"column",alignItems:"center",gap:"6px"}} href="/dashboard">
          <span className="ic">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M18 6 7 17M7 8v9h9" />
            </svg>
          </span>
          <span className="mu">Request</span>
        </Link>
<Link style={{textDecoration:"none",color:"var(--tx)",display:"flex",flexDirection:"column",alignItems:"center",gap:"6px"}} href="/dashboard">
          <span className="ic">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="5" cy="12" r="1.2" />
              <circle cx="12" cy="12" r="1.2" />
              <circle cx="19" cy="12" r="1.2" />
            </svg>
          </span>
          <span className="mu">More</span>
        </Link>
      </div>
    </div>
<Link className="card" style={{height:"46px",display:"flex",alignItems:"center",justifyContent:"center",gap:"8px",color:"var(--ac)",fontSize:"13px",fontWeight:"600",textDecoration:"none"}} href="/dashboard">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 8h14l-3-3M20 16H6l3 3" />
      </svg>Check Our Rates</Link>
<p className="lb">My Wallets</p>
    <div style={{display:"grid",gridTemplateColumns:"repeat(2,minmax(0,1fr))",gap:"12px",marginTop:"-6px"}}>
      <div className="card" style={{padding:"12px 14px"}}>
        <div style={{display:"flex",alignItems:"center",gap:"6px"}}>
          <span style={{width:"14px",height:"14px",borderRadius:"50%",background:"#2F5BEA"}}>
          </span>
          <span className="mu">EUR</span>
        </div>
        <div className="t" style={{marginTop:"8px",fontSize:"17px"}}>€1,240.50 <span className="mu">EUR</span>
        </div>
      </div>
      <div className="card" style={{padding:"12px 14px"}}>
        <div style={{display:"flex",alignItems:"center",gap:"6px"}}>
          <span style={{width:"14px",height:"14px",borderRadius:"50%",background:"#D64545"}}>
          </span>
          <span className="mu">USD</span>
        </div>
        <div className="t" style={{marginTop:"8px",fontSize:"17px"}}>$310.00 <span className="mu">USD</span>
        </div>
      </div>
    </div>
<p className="lb">Quick Send</p>
    <div style={{display:"flex",justifyContent:"space-between",marginTop:"-6px"}}>
      <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:"6px",width:"64px"}}>
        <div className="av">AB</div>
        <span className="mu">Abenezer B.</span>
      </div>
      <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:"6px",width:"64px"}}>
        <div className="av">LM</div>
        <span className="mu">Lisa M.</span>
      </div>
      <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:"6px",width:"64px"}}>
        <div className="av">DK</div>
        <span className="mu">Daniel K.</span>
      </div>
      <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:"6px",width:"64px"}}>
        <Link className="av" aria-label="New recipient" href="/send">+</Link>
        <span className="mu">New</span>
      </div>
    </div>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
      <p className="lb">Recent transactions</p>
      <Link style={{color:"var(--ac)",fontSize:"13px",fontWeight:"600",textDecoration:"none"}} href="/dashboard">See all</Link>
    </div>
    <div className="card" style={{marginTop:"-6px"}}>
      <div className="row">
        <div className="av">LM</div>
        <div className="g">
          <div className="t">Lisa M.</div>
          <div className="mu">Sent · Today</div>
        </div>
        <div className="t" style={{color:"var(--tx)"}}>−2,500.00 ETB</div>
      </div>
      <div className="row">
        <div className="av">AB</div>
        <div className="g">
          <div className="t">Abenezer B.</div>
          <div className="mu">Received · Yesterday</div>
        </div>
        <div className="t" style={{color:"var(--ac)"}}>+10,000.00 ETB</div>
      </div>
      <div className="row">
        <div className="av">DK</div>
        <div className="g">
          <div className="t">Daniel K.</div>
          <div className="mu">Sent · Mon</div>
        </div>
        <div className="t" style={{color:"var(--tx)"}}>−€40.00</div>
      </div>
      <div className="row">
        <div className="av">ET</div>
        <div className="g">
          <div className="t">Ethio Telecom</div>
          <div className="mu">Airtime · Sun</div>
        </div>
        <div className="t" style={{color:"var(--tx)"}}>−150.00 ETB</div>
      </div>
      <div className="row">
        <div className="av">TB</div>
        <div className="g">
          <div className="t">Telebirr top-up</div>
          <div className="mu">Added · Fri</div>
        </div>
        <div className="t" style={{color:"var(--ac)"}}>+20,000.00 ETB</div>
      </div>
      <div className="row">
        <div className="av">LM</div>
        <div className="g">
          <div className="t">Lisa M.</div>
          <div className="mu">Sent · 9 Dec</div>
        </div>
        <div className="t" style={{color:"var(--tx)"}}>−$25.00</div>
      </div>
    </div>
    </TabScreen>
  );
}
