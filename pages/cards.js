import Link from 'next/link';
import { TabScreen } from '../components';

export default function Cards() {
  return (
    <TabScreen title="Virtual cards" active="card">
    <div style={{position:"relative",height:"270px",marginTop:"4px"}}>
      <div style={{position:"absolute",top:"0px",left:"28px",right:"28px",height:"190px",borderRadius:"20px",background:"linear-gradient(135deg,var(--stack-a1),var(--stack-a2))",border:"1px solid var(--stack-border)",zIndex:"1",padding:"18px",color:"#fff",overflow:"hidden"}}>
      </div>
      <div style={{position:"absolute",top:"34px",left:"14px",right:"14px",height:"190px",borderRadius:"20px",background:"linear-gradient(135deg,var(--stack-b1),var(--stack-b2))",border:"1px solid var(--stack-border)",zIndex:"2",padding:"18px",color:"#fff",overflow:"hidden"}}>
      </div>
      <div style={{position:"absolute",top:"76px",left:"0px",right:"0px",height:"190px",borderRadius:"20px",background:"linear-gradient(135deg,var(--stack-c1),var(--stack-c2))",border:"1px solid var(--stack-border)",zIndex:"3",padding:"18px",color:"#fff",overflow:"hidden"}}>
        <svg width="190" height="190" viewBox="0 0 100 100" fill="none" style={{position:"absolute",right:"-30px",top:"-6px",opacity:".09"}} aria-hidden="true">
          <path d="M4.5 99V45.5a45.5 45.5 0 0 1 91 0V99L82 92V45.5a32 32 0 0 0-64 0V92z" fill="#fff" />
          <path d="M27 87.5V46a22.9 22.9 0 0 1 45.8 0v41.3L61.3 81V46a11.3 11.3 0 0 0-22.6 0v35.7z" fill="#fff" />
          <path d="M38.7 66 49.5 63V75L44 80l-5.3 1z" fill="#fff" />
        </svg>
        <div style={{position:"relative",zIndex:"1",height:"100%",display:"flex",flexDirection:"column",justifyContent:"space-between"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <span style={{display:"flex",alignItems:"center",gap:"6px"}}>
              <svg width="22" height="22" viewBox="0 0 100 100" fill="none" style={{}} aria-hidden="true">
                <path d="M4.5 99V45.5a45.5 45.5 0 0 1 91 0V99L82 92V45.5a32 32 0 0 0-64 0V92z" fill="var(--brand)" />
                <path d="M27 87.5V46a22.9 22.9 0 0 1 45.8 0v41.3L61.3 81V46a11.3 11.3 0 0 0-22.6 0v35.7z" fill="#fff" />
                <path d="M38.7 66 49.5 63V75L44 80l-5.3 1z" fill="var(--brand)" />
              </svg>
              <span className="sora" style={{fontWeight:"700",fontSize:"16px"}}>AvenPay</span>
            </span>
            <span style={{width:"40px",height:"22px",borderRadius:"11px",background:"var(--stack-toggle)",position:"relative"}}>
              <span style={{position:"absolute",right:"3px",top:"3px",width:"16px",height:"16px",borderRadius:"50%",background:"#fff"}}>
              </span>
            </span>
          </div>
          <div className="sora" style={{fontSize:"21px",letterSpacing:".06em"}}>7812 2139 0823 4482</div>
          <div style={{display:"flex",justifyContent:"space-between",fontSize:"12px",color:"var(--stack-mu)"}}>
            <span>Valid thru<br />
              <b style={{color:"#fff"}}>03/28</b>
            </span>
            <span>CVV<br />
              <b style={{color:"#fff"}}>006</b>
            </span>
            <span style={{alignSelf:"flex-end",color:"#fff",fontSize:"13px"}}>Abenezer Berhanu</span>
          </div>
        </div>
      </div>
    </div>
    <div style={{display:"flex",flexDirection:"column",gap:"14px"}}>
      <div style={{display:"flex",gap:"12px"}}>
        <span className="ic" style={{flex:"none"}}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
          </svg>
        </span>
        <div>
          <div className="t">Global, low-friction spending</div>
          <div className="mu">Spend directly from your balance worldwide with fewer fees when you travel.</div>
        </div>
      </div>
      <div style={{display:"flex",gap:"12px"}}>
        <span className="ic" style={{flex:"none"}}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="2.5" y="5" width="19" height="14" rx="3" />
            <path d="M2.5 10h19" />
          </svg>
        </span>
        <div>
          <div className="t">Instant virtual cards & wallets</div>
          <div className="mu">Get a virtual card instantly and add it to Apple Pay and Google Pay.</div>
        </div>
      </div>
      <div style={{display:"flex",gap:"12px"}}>
        <span className="ic" style={{flex:"none"}}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z" />
          </svg>
        </span>
        <div>
          <div className="t">Secure, compliant & predictable</div>
          <div className="mu">Enterprise-grade compliance and card controls with predictable fees.</div>
        </div>
      </div>
    </div>
    <div style={{flex:"1"}}>
    </div>
    <Link className="btn" style={{marginBottom:"104px"}} href="/cards">Coming Soon / Join Waitlist</Link>
    </TabScreen>
  );
}
