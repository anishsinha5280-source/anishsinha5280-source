import { useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Github, Linkedin, Menu, X, MoveUpRight, Sparkles, Command, ExternalLink } from 'lucide-react';

const projects = [
  { n:'01', title:'Cyber-ROI', type:'Security / Product', desc:'A vulnerability prioritization experience that turns scattered findings into a clearer remediation order.', tags:['TypeScript','Risk prioritization'], url:'https://github.com/anishsinha5280-source/Cyber-ROI-Vulnerability-Risk-Prioritization', visual:'risk' },
  { n:'02', title:'CampusPass', type:'Full-stack / Systems', desc:'A campus event ticketing workflow with signed QR passes, email delivery and verified gate check-ins.', tags:['Next.js','PostgreSQL','JWT','QR'], url:'https://github.com/anishsinha5280-source/qr-ticketing-system', visual:'pass' },
  { n:'03', title:'Neon Rift', type:'Game / Interactive', desc:'A wave-survival arena built for desktop and browser, with scalable waves and performance-minded object pooling.', tags:['Godot 4','React','Canvas'], url:'https://github.com/anishsinha5280-source/neon_rift_survival_game', visual:'rift' },
  { n:'04', title:'EV Charging Engine', type:'Database / Engineering', desc:'A relational engine for fleet reservations, depot capacity and coordinated EV charging workflows.', tags:['SQL Server','Procedures','Triggers'], visual:'grid' },
];
const skills = [ ['01','Build','C · C++ · Python · Java · TypeScript · JavaScript · SQL'], ['02','Design & ship','React · Next.js · Git · Component architecture'], ['03','Understand systems','Linux · Networking · Wireshark · SQL Server'], ['04','Explore','Machine learning · AI-assisted security · OSINT'] ];
const labs = [
  ['LAB 01','Adaptive University Research Network','Context-aware access control across university labs, faculty, students and servers.','VLANs / Routing / ACLs / Firewalls'],
  ['LAB 02','AI-Assisted Security Evaluation','Reproducible comparison of LLM-assisted agents in isolated web and network security labs.','LLM evaluation / Web security / Reproducibility'],
  ['LAB 03','AI-Assisted OSINT, Privacy and Law','Researching how AI-assisted collection and correlation of public information can affect privacy and legal safeguards.','OSINT / Privacy / Responsible data use'],
];
const nav = [['About','about'],['Selected work','work'],['Toolkit','toolkit'],['Research','research'],['Contact','contact']];
const fade = { hidden:{opacity:0,y:28}, show:{opacity:1,y:0,transition:{duration:.7,ease:[.22,1,.36,1] as const}} };

function Reveal({children, className=''}:{children:React.ReactNode,className?:string}) { return <motion.div className={className} variants={fade} initial="hidden" whileInView="show" viewport={{once:true,amount:.16}}>{children}</motion.div>; }
function ProjectArt({kind}:{kind:string}) { return <div className={`project-art art-${kind}`}>
  {kind==='risk' && <><div className="art-label">EXPOSURE INDEX <b>LIVE VIEW</b></div><div className="risk-score">72<span>/100</span></div><div className="risk-bars"><i/><i/><i/><i/><i/></div><div className="art-bottom">PRIORITY MATRIX <span>01—04</span></div></>}
  {kind==='pass' && <><div className="ticket"><div className="ticket-top">CAMPUS / ACCESS PASS</div><div className="qr"><i/><i/><i/><i/><i/><i/><i/><i/><i/></div><strong>ENTRY<br/>VERIFIED</strong><small>EVENT 024 · GATE A</small></div><div className="pass-orbit"/></>}
  {kind==='rift' && <><div className="rift-ring r1"/><div className="rift-ring r2"/><div className="rift-core"/><span className="rift-caption">WAVE 07 / SURVIVE</span></>}
  {kind==='grid' && <><div className="depot-grid">{Array.from({length:36},(_,i)=><i key={i}/>)}</div><div className="grid-readout">GRID LOAD <b>68.4%</b><span>CHARGING SEQUENCE / OPTIMIZED</span></div></>}
</div> }

export default function App() {
  const [menu,setMenu] = useState(false); const [active,setActive] = useState(''); const [time,setTime] = useState('');
  const { scrollYProgress } = useScroll(); const progress = useSpring(scrollYProgress,{stiffness:100,damping:30});
  const heroY = useTransform(scrollYProgress,[0,.35],[0,120]);
  useEffect(()=>{const tick=()=>setTime(new Intl.DateTimeFormat('en-IN',{hour:'2-digit',minute:'2-digit',hour12:false,timeZone:'Asia/Kolkata'}).format(new Date()));tick();const id=setInterval(tick,30000);return()=>clearInterval(id)},[]);
  useEffect(()=>{const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)setActive(e.target.id)}),{rootMargin:'-35% 0px -55% 0px'});nav.forEach(([,id])=>{const el=document.getElementById(id);if(el)observer.observe(el)});return()=>observer.disconnect()},[]);
  const go=(id:string)=>{document.getElementById(id)?.scrollIntoView({behavior:'smooth'});setMenu(false)};
  return <div className="site-shell">
    <motion.div className="scroll-progress" style={{scaleX:progress}}/>
    <header className="nav-wrap"><a className="brand" href="#top" aria-label="Anish Sinha home"><span className="brand-mark">A<span>.</span></span><span>ANISH SINHA<small>PORTFOLIO / 2026</small></span></a>
      <nav className="desktop-nav">{nav.map(([label,id])=><button key={id} className={active===id?'nav-active':''} onClick={()=>go(id)}>{label}<span>↗</span></button>)}</nav>
      <div className="nav-right"><span className="availability"><i/> OPEN TO OPPORTUNITIES</span><button className="menu-button" onClick={()=>setMenu(!menu)} aria-label="Toggle navigation">{menu?<X/>:<Menu/>}</button></div>
    </header>
    <AnimatePresence>{menu&&<motion.div className="mobile-menu" initial={{opacity:0,y:-12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-12}}>{nav.map(([label,id],i)=><button key={id} onClick={()=>go(id)}><span>0{i+1}</span>{label}<ArrowUpRight/></button>)}</motion.div>}</AnimatePresence>

    <main id="top">
      <section className="hero">
        <div className="hero-image"/><div className="hero-shade"/><motion.div className="hero-image-drift" style={{y:heroY}}/>
        <div className="hero-meta"><span>INDEPENDENT THINKER / PRACTICAL BUILDER</span><span>VIT · INDIA <b>—</b> {time||'IST'}</span></div>
        <div className="hero-content"><motion.p className="eyebrow" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:.2}}>COMPUTER SCIENCE & ENGINEERING <i/> CYBERSECURITY</motion.p>
          <motion.h1 initial={{opacity:0,y:35}} animate={{opacity:1,y:0}} transition={{duration:1,delay:.25,ease:[.22,1,.36,1]}}>Curious mind.<br/><em>Relentless</em> builder<span className="period">.</span></motion.h1>
          <motion.div className="hero-bottom" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.8}}><p>I explore the space between software, systems and security — then turn what I learn into things that work.</p><button className="circle-link" onClick={()=>go('work')} aria-label="Explore selected work"><ArrowDown/></button></motion.div>
        </div>
        <div className="hero-index"><span>SCROLL TO EXPLORE</span><span className="hero-line"/><span>01 / 05</span></div>
        <div className="hero-stamp"><span>BUILD</span><span>WITH</span><b>INTENT</b><span>↘</span></div>
      </section>

      <section className="intro section-pad" id="about"><Reveal><div className="section-kicker"><span>01 / A LITTLE CONTEXT</span><span>THE PERSON BEHIND THE BUILDS</span></div><div className="intro-layout"><h2>Not just interested in how things <em>look.</em><br/>I want to know how they <em>work.</em></h2><div className="intro-copy"><p className="lead">I'm Anish — a Computer Science student at VIT, focused on cybersecurity and curious about the systems underneath everyday technology.</p><p>I like moving between disciplines: building interfaces, shaping databases, understanding networks and testing security ideas in controlled environments. I learn by making, breaking, documenting and improving.</p><div className="intro-signature">ANISH SINHA <span>— VELLORE, INDIA</span></div></div></div></Reveal>
        <div className="about-strip"><div><span>01</span><b>THINK</b><small>Ask better questions.</small></div><div><span>02</span><b>BUILD</b><small>Make ideas tangible.</small></div><div><span>03</span><b>TEST</b><small>Find what holds up.</small></div><div><span>04</span><b>REFINE</b><small>Make the next version better.</small></div></div>
      </section>

      <section className="work section-pad" id="work"><Reveal><div className="section-kicker"><span>02 / SELECTED WORK</span><span>IDEAS, MADE REAL</span></div><div className="section-heading"><h2>Things I've<br/><em>put into motion.</em></h2><p>A selection of projects across security, full-stack engineering, interactive systems and data architecture.</p></div></Reveal>
        <div className="project-list">{projects.map((p)=><Reveal key={p.n}><article className="project-row"><div className="project-info"><div className="project-meta"><span>{p.n} / 04</span><span>{p.type}</span></div><h3>{p.title}</h3><p>{p.desc}</p><div className="tag-list">{p.tags.map(t=><span key={t}>{t}</span>)}</div>{p.url?<a className="text-link" href={p.url} target="_blank" rel="noreferrer">EXPLORE REPOSITORY <ArrowUpRight size={15}/></a>:<span className="project-note">PRIVATE BUILD / DOCUMENTATION AVAILABLE ON REQUEST</span>}</div><div className="project-visual"><ProjectArt kind={p.visual}/><span className="visual-index">PROJECT / {p.n}</span></div></article></Reveal>)}</div>
      </section>

      <section className="toolkit section-pad" id="toolkit"><Reveal><div className="section-kicker"><span>03 / TOOLKIT</span><span>TOOLS ARE A MEANS, NOT THE POINT</span></div><div className="toolkit-layout"><h2>Curiosity<br/>has a <em>toolbox.</em></h2><div className="toolkit-list">{skills.map(([n,title,desc])=><div className="skill-row" key={n}><span>{n}</span><div><h3>{title}</h3><p>{desc}</p></div><ArrowUpRight size={18}/></div>)}</div></div></Reveal><div className="toolkit-foot"><span>ALWAYS LEARNING / ALWAYS ITERATING</span><span>NO TOOL IS THE WHOLE STORY ↗</span></div></section>

      <section className="research section-pad" id="research"><Reveal><div className="section-kicker"><span>04 / OPEN NOTEBOOK</span><span>QUESTIONS I'M EXPLORING</span></div><div className="section-heading"><h2>Work in<br/><em>progress.</em></h2><p>Some things are not finished products. They are questions worth spending time with.</p></div></Reveal><div className="lab-list">{labs.map(([code,title,desc,tags])=><Reveal key={code}><article className="lab-row"><span className="lab-code">{code}</span><div><h3>{title}</h3><p>{desc}</p><small>{tags}</small></div><span className="lab-status"><i/> EXPLORING</span></article></Reveal>)}</div></section>

      <section className="contact section-pad" id="contact"><div className="contact-backdrop"/><Reveal><div className="section-kicker"><span>05 / MAKE CONTACT</span><span>GOOD THINGS START WITH A CONVERSATION</span></div><p className="contact-overline">HAVE A QUESTION, IDEA OR SOMETHING INTERESTING TO BUILD?</p><h2>Let's make<br/><em>something matter.</em></h2><div className="contact-bottom"><p>Open to internships, collaborations and conversations around engineering, security and creative technology.</p><div className="social-links"><a href="https://github.com/anishsinha5280-source" target="_blank" rel="noreferrer"><Github/> GITHUB <ArrowUpRight/></a><a href="https://www.linkedin.com/in/anish-sinha-cybersec/" target="_blank" rel="noreferrer"><Linkedin/> LINKEDIN <ArrowUpRight/></a></div></div></Reveal></section>
    </main>
    <footer className="footer"><a className="footer-brand" href="#top">ANISH<span>.</span></a><span>DESIGNED TO KEEP EXPLORING.</span><a href="#top">BACK TO TOP <MoveUpRight size={14}/></a><small>© 2026 ANISH SINHA · BUILT WITH INTENT</small></footer>
  </div>;
}
