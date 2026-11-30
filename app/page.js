'use client';

import { useEffect, useRef, useState } from 'react';

const reelBase = process.env.NEXT_PUBLIC_BASE_PATH || '';
const reelUrl = reelBase + '/hero-video.mp4';
const reelPoster = reelBase + '/hero-poster.jpg';
const resumeUrl = (process.env.NEXT_PUBLIC_BASE_PATH || '') + '/Syam_Prakash_Resume.pdf';

const projects = [
  {name:'NanoLink',featured:true,tag:'BACKEND / SYSTEMS',num:'01',desc:'Create a short link and matching QR code. Redis serves repeat redirects, while a separate worker processes click events.',stack:['Go','Gin','PostgreSQL','Redis','ClickHouse'],repo:'https://github.com/shyamprakash534/nanolink1',live:'https://nanolink1.onrender.com',metric:'DISTRIBUTED SYSTEM',group:'Backend',visual:'network',detail:'REST APIs for URL creation, redirection and QR generation with a lightweight redirect path and analytics.',evidence:['Redis caching and rate limiting','PostgreSQL + ClickHouse analytics','Docker Compose, Terraform, Prometheus and Grafana']},
  {name:'Grounded RAG',featured:true,tag:'GENAI / RAG',num:'02',desc:'Search a document and trace the answer to a source passage. The included leave policy answers how many days carry over: five.',stack:['Python','FastAPI','ChromaDB','Ollama'],repo:'https://github.com/shyamprakash534/grounded-rag',live:'https://grounded-rag-oww5.onrender.com',metric:'SOURCE-GROUNDED AI',group:'AI & ML',visual:'rag',detail:'The hosted demo retrieves passages from PDF, TXT or Markdown files. The local version uses Ollama to generate answers from those passages.',demoLabel:'Try hosted document search',sample:{question:'How many unused leave days can I carry over?',answer:'Up to 5 days.',passage:'A maximum of 5 unused leave days may be carried over to the next year.',source:'sample-policy.txt',url:'https://github.com/shyamprakash534/grounded-rag/blob/main/sample-policy.txt'},evidence:['Local embeddings with Ollama + ChromaDB','Source citations in generated answers','Unit tests and GitHub Actions CI']},
  {name:'CodeForge',featured:true,tag:'AI / GENAI',num:'03',desc:'Follow a coding request through testing and review. A failed test routes the change back for repair, and a human approval step precedes pull request creation.',stack:['Python','LangGraph','FastAPI','Docker'],repo:'https://github.com/shyamprakash534/Codeforge',live:'https://codeforge-3l85.onrender.com',metric:'MULTI-AGENT WORKSPACE',group:'AI & ML',visual:'terminal',detail:'Plan → research → architect → code → test → debug → review → security → approval.',evidence:['Specialised multi-agent workflow','FastAPI + Streamlit + Docker','Automated tests and GitHub Actions CI']},
  {name:'AWS E-Commerce Pipeline',tag:'CLOUD / DATA',num:'04',desc:'An analytics dashboard with an AWS pipeline design spanning raw data, curated datasets and business insights.',stack:['Streamlit','Pandas','S3','Glue','Athena'],repo:'https://github.com/shyamprakash534/aws-ecommerce-data-pipeline',live:'https://aws-ecommerce-data-pipeline.onrender.com',metric:'ETL / ANALYTICS',group:'Cloud & Data',visual:'pipeline',detail:'CSV validation, revenue, order-volume, AOV, trends and late-delivery insights.',evidence:['Raw S3 → Glue → curated S3 → Athena design','Analytics dashboard with business KPIs','GitHub Actions CI']},
  {name:'JobMatch AI',tag:'PYTHON / AI',num:'05',desc:'A source-first job matching product that parses resumes and ranks opportunities with weighted relevance.',stack:['Python','FastAPI','httpx','pypdf'],repo:'https://github.com/shyamprakash534/ai-job-application-tracker',live:'https://ai-job-application-tracker-o9vp.onrender.com',metric:'PRODUCT ENGINEERING',group:'Backend',visual:'jobs',detail:'Upload a resume, add skills and locations, and get ranked jobs from public sources.',evidence:['Public job APIs called server-side','Weighted relevance scoring','Original listing links rather than guessed application URLs']},
  {name:'Drug & Dosage Recommender',tag:'MACHINE LEARNING',num:'06',desc:'A Flask machine-learning prototype with rule-based safety checks. Educational demo, not medical advice.',stack:['Python','Scikit-learn','Flask','Gunicorn'],repo:'https://github.com/shyamprakash534/drug-recommendation',live:'https://drug-recommendation-5uxr.onrender.com',metric:'EDUCATIONAL ML DEMO',group:'AI & ML',visual:'model',detail:'End-to-end ML application from model training and inference to a web interface and PDF report.',evidence:['Random Forest drug prediction','Gradient Boosting dosage prediction','Joblib model persistence and PDF reports']},
  {name:'AI Social Media Agent',tag:'AI / AUTOMATION',num:'07',desc:'A human-in-the-loop content workflow for generating, reviewing and approving social posts before publishing.',stack:['Python','FastAPI','LangGraph','Next.js','Redis','Celery','Docker'],repo:'https://github.com/shyamprakash534/ai-social-media-agent',live:'https://ai-social-media-agent-rho.vercel.app',metric:'HUMAN-IN-THE-LOOP AI',group:'AI & ML',visual:'social',detail:'A social content dashboard backed by a FastAPI service. The workflow creates a draft, runs review checks and pauses for a human decision. OpenAI generation, LinkedIn OAuth and Slack approvals are supported when their credentials are configured; demo publishing is the default.',evidence:['LangGraph workflow: generate → review → human approval','FastAPI endpoints for draft generation, editing, approval and rejection','LinkedIn OAuth and Slack approval integration points','Celery / Redis scheduling components; a separate worker is required for background publishing']}
];

const expertise = [
  {num:'01',title:'Backend Development',category:'ENGINEERING',text:'Build practical APIs and services with clear boundaries, predictable behavior and maintainable code.',stack:'Python · FastAPI · Flask · Go'},
  {num:'02',title:'Applied AI & ML',category:'INTELLIGENCE',text:'Turn models and retrieval workflows into usable applications with attention to grounded outputs and evaluation.',stack:'Scikit-learn · XGBoost · RAG · LangGraph'},
  {num:'03',title:'Cloud & Data Systems',category:'INFRASTRUCTURE',text:'Connect data pipelines, storage, analytics and containerized services into systems that can be run and observed.',stack:'AWS · Docker · PostgreSQL · Redis'}
];

const skills = {
  'Languages & Core':['Python','JavaScript','SQL','Go','Statistics'],
  'AI / ML / GenAI':['Scikit-learn','XGBoost','LangGraph','RAG','ChromaDB','Ollama'],
  'Backend & Web':['FastAPI','Flask','REST APIs','React','Node.js'],
  'Cloud & Data':['AWS','S3','Glue','Athena','Docker','PostgreSQL','Redis','ClickHouse']
};

const certifications = [
  {name:'Google AI Professional Certificate',issuer:'Google · Coursera',note:'7-course professional certificate covering AI fundamentals, research, communication, content creation, data analysis and app building · Aug 8, 2026',mark:'AI'},
  {name:'Claude 101',issuer:'Anthropic',note:'Certificate of completion for Claude 101',mark:'CLAUDE'},
  {name:'AWS Cloud Practitioner',issuer:'Amazon Web Services',note:'Cloud fundamentals and core AWS concepts',mark:'AWS'},
  {name:'Oracle Certified Foundations Associate — Agentic AI',issuer:'Oracle',note:'Foundations credential in agentic AI · 2026',mark:'ORCL'}
];

function Arrow(){return <svg className="arrow-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M7 17 17 7M7 7h10v10"/></svg>}

function ReelIcon({kind}){return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{kind==='play'?<path d="m9 5 11 7-11 7Z"/>:kind==='pause'?<path d="M8 5v14M16 5v14"/>:<><path d="m11 5-6 4H2v6h3l6 4Z"/>{kind==='muted'?<path d="m17 9 5 6m0-6-5 6"/>:<path d="M16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>}</>}</svg>}

export default function Home(){
  const [menu,setMenu]=useState(false),[muted,setMuted]=useState(true),[active,setActive]=useState(null),[projectFilter,setProjectFilter]=useState('All'),[enableVideo,setEnableVideo]=useState(false),[paused,setPaused]=useState(false),[videoPlaying,setVideoPlaying]=useState(false);
  const videoRef=useRef(null), progressRef=useRef(null), menuButtonRef=useRef(null), returnFocusRef=useRef(null);

  useEffect(()=>{
    if(!menu&&!active)return;
    const previousOverflow=document.body.style.overflow;
    document.body.style.overflow='hidden';
    // Isolate the open dialog from background controls for keyboard and screen readers.
    const background=Array.from(document.querySelector('.site').children).filter(el=>!el.matches('.modal'));
    const previous=background.map(el=>el.inert);
    background.forEach(el=>{el.inert=true;});
    return()=>{document.body.style.overflow=previousOverflow;background.forEach((el,i)=>{el.inert=previous[i];});};
  },[menu,active]);
  useEffect(()=>{
    const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateVideo=()=>setEnableVideo(!reduceMotion.matches&&!navigator.connection?.saveData);
    updateVideo();
    reduceMotion.addEventListener?.('change',updateVideo);
    return()=>reduceMotion.removeEventListener?.('change',updateVideo);
  },[]);
  useEffect(()=>{
    const video=videoRef.current;
    if(!video)return;
    if(!enableVideo){video.pause();return;}
    video.defaultMuted = true;
    let inView=true;
    const syncPlayback=()=>{
      if(paused||menu||active||document.hidden||!inView){video.pause();return;}
      video.play().catch(()=>setVideoPlaying(false));
    };
    const observer=new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;syncPlayback();});
    observer.observe(video.closest('.hero'));
    document.addEventListener('visibilitychange',syncPlayback);
    syncPlayback();
    return()=>{observer.disconnect();document.removeEventListener('visibilitychange',syncPlayback);};
  },[enableVideo,paused,menu,active]);
  useEffect(()=>{const closeOnEscape=event=>{if(event.key==='Escape'){setMenu(false);setActive(null);}};window.addEventListener('keydown',closeOnEscape);return()=>window.removeEventListener('keydown',closeOnEscape);},[]);
  useEffect(()=>{
    if(menu||active){
      const dialogSelector=menu?'.menu-modal[role="dialog"]':'.project-modal[role="dialog"]';
      const frame=requestAnimationFrame(()=>document.querySelector(`${dialogSelector} .modal-close`)?.focus());
      const trapFocus=event=>{
        if(event.key!=='Tab')return;
        const dialog=document.querySelector(dialogSelector);
        if(!dialog)return;
        const focusable=Array.from(dialog.querySelectorAll('a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])')).filter(element=>!element.hasAttribute('hidden')&&element.getAttribute('aria-hidden')!=='true');
        if(!focusable.length){event.preventDefault();dialog.focus();return;}
        const first=focusable[0],last=focusable[focusable.length-1];
        if(event.shiftKey&&(document.activeElement===first||!dialog.contains(document.activeElement))){event.preventDefault();last.focus();}
        else if(!event.shiftKey&&(document.activeElement===last||!dialog.contains(document.activeElement))){event.preventDefault();first.focus();}
      };
      document.addEventListener('keydown',trapFocus);
      return()=>{cancelAnimationFrame(frame);document.removeEventListener('keydown',trapFocus);};
    }
    returnFocusRef.current?.focus?.({preventScroll:true});
    returnFocusRef.current=null;
  },[menu,active]);
  useEffect(()=>{let frame=0;const updateProgress=()=>{if(frame)cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{const max=document.documentElement.scrollHeight-window.innerHeight;progressRef.current?.style.setProperty('--scroll-progress',String(max>0?Math.min(1,window.scrollY/max):0));frame=0;});};window.addEventListener('scroll',updateProgress,{passive:true});window.addEventListener('resize',updateProgress);updateProgress();return()=>{window.removeEventListener('scroll',updateProgress);window.removeEventListener('resize',updateProgress);if(frame)cancelAnimationFrame(frame);};},[]);
  useEffect(()=>{const items=document.querySelectorAll('.reveal-on-scroll');if(!('IntersectionObserver' in window)){items.forEach(item=>item.classList.add('is-visible'));return;}const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}});},{threshold:0.12});items.forEach(item=>observer.observe(item));return()=>observer.disconnect();},[]);
  const togglePlayback=()=>{
    const video=videoRef.current;
    if(!video)return;
    if(!enableVideo){
      video.muted=muted;
      setEnableVideo(true);
    }
    if(!video.paused){setPaused(true);video.pause();}
    else{setPaused(false);video.play().catch(()=>setVideoPlaying(false));}
  };
  const toggleMute=()=>{if(!videoRef.current)return;videoRef.current.muted=!videoRef.current.muted;setMuted(videoRef.current.muted);};
  const visibleProjectCount=projectFilter==='All'?projects.length:projects.filter(p=>p.group===projectFilter).length;

  return <main id="main-content" className="site"><a className="skip-link" href="#projects">Skip to selected work</a><div ref={progressRef} className="scroll-progress" aria-hidden="true"/>
    <nav className="nav" aria-label="Main navigation">
    <a href="#top" className="brand">Syam Prakash<span className="brand-dot">.</span></a>
    <div className="navlinks"><a href="#top">Home</a><a href="#projects">Projects</a><a href="#expertise">Expertise</a><a href="#education">Education</a><a href="#contact">Contact</a></div>
    <div className="nav-right"><span className="availability"><b/> Open to opportunities</span><a className="nav-resume" href={resumeUrl}>Resume <Arrow/></a><button ref={menuButtonRef} className="menu-button" aria-label="Open menu" aria-expanded={menu} aria-controls="site-menu" onClick={event=>{returnFocusRef.current=event.currentTarget;setMenu(true)}}><span>Menu</span></button></div>
  </nav>
    {menu&&<div id="site-menu" className="modal menu-modal" role="dialog" tabIndex={-1} aria-modal="true" aria-label="Site navigation" onClick={()=>setMenu(false)}><div className="modal-card menu-card" onClick={e=>e.stopPropagation()}><div className="menu-card-head"><a href="#top" className="brand" onClick={()=>setMenu(false)}>Syam Prakash<span className="brand-dot">.</span></a><button className="modal-close" onClick={()=>setMenu(false)} aria-label="Close menu">×</button></div><div className="section-kicker">NAVIGATE</div><div className="contact-links"><a className="contact-link" href="#top" onClick={()=>setMenu(false)}>Overview <Arrow/></a><a className="contact-link" href="#projects" onClick={()=>setMenu(false)}>Projects <Arrow/></a><a className="contact-link" href="#expertise" onClick={()=>setMenu(false)}>Expertise <Arrow/></a><a className="contact-link" href="#skills" onClick={()=>setMenu(false)}>Skills <Arrow/></a><a className="contact-link" href="#education" onClick={()=>setMenu(false)}>Education <Arrow/></a><a className="contact-link" href="#certifications" onClick={()=>setMenu(false)}>Certifications <Arrow/></a><a className="contact-link" href={resumeUrl}>Resume <Arrow/></a><a className="contact-link" href="#contact" onClick={()=>setMenu(false)}>Contact <Arrow/></a></div><a className="pill menu-hire" href="mailto:shyamprakash534@gmail.com" onClick={()=>setMenu(false)}>Let’s connect <Arrow/></a></div></div>}
    <section className="hero" id="top">
      <video ref={videoRef} className="hero-video" autoPlay={enableVideo && !paused && !menu && !active} muted={muted} loop playsInline preload={enableVideo ? 'auto' : 'none'} poster={reelPoster} onPlaying={()=>setVideoPlaying(true)} onPause={()=>setVideoPlaying(false)} aria-hidden="true">
        <source src={reelBase + '/hero-reel.webm'} type="video/webm"/>
        <source src={reelUrl} type="video/mp4"/>
      </video>
      <div className="hero-video-shade"/>
      <div className="hero-content"><div className="hero-copy">
        <p className="hero-eyebrow"><span className="hero-status-dot"/><span className="hero-degree-full">Master’s degree in Computer Applications · 2026 / Software Developer</span><span className="hero-degree-short">Software Developer · Master’s 2026</span></p>
        <h1>Syam Prakash<span className="hero-title-period">.</span></h1>
        <p className="hero-lead">I build Python backends, source-grounded AI applications and data workflows, with a focus on clear design and maintainable code.</p>
        <div className="actions"><a className="pill primary" href="#projects">Explore projects <Arrow/></a><a className="pill light" href={resumeUrl}>Resume <Arrow/></a><a className="hero-contact" href="#contact">Let’s connect <Arrow/></a></div>
        <div className="hero-proof" aria-label="Portfolio highlights"><span><b>{projects.length.toString().padStart(2,'0')}</b> Selected builds</span><span><b>03</b> Focus areas</span><span><b>2026</b> Master’s degree</span></div>
      </div></div>
      {<div className="hero-tools"><div className="reel-controls"><button type="button" className="mute" onClick={togglePlayback} aria-label={videoPlaying?'Pause portfolio reel':'Play portfolio reel'} title={videoPlaying?'Pause reel':'Play reel'}><ReelIcon kind={videoPlaying?'pause':'play'}/></button><button type="button" className="mute" onClick={toggleMute} aria-label={muted?'Unmute portfolio reel':'Mute portfolio reel'} title={muted?'Unmute reel':'Mute reel'}><ReelIcon kind={muted?'muted':'sound'}/></button></div><span className="reel-label">PORTFOLIO REEL</span></div>}
      <div className="scroll-cue">SCROLL TO EXPLORE <span>↓</span></div>
    </section>
    <section className="section projects reveal-on-scroll" id="projects"><div className="section-kicker">02 / SELECTED WORK</div><div className="project-intro"><div><p className="project-overline">SELECTED BUILDS</p><h2>Selected work.<br/><em>Practical impact.</em></h2></div><p>Explore backend, AI and data projects through implementation highlights, source code and interactive demos.</p></div><p className="project-visual-note">Visuals are illustrative UI concepts; case studies link to actual implementations and hosted demos.</p><div className="project-controls"><div className="project-filters" role="group" aria-label="Filter projects by discipline">{['All','AI & ML','Backend','Cloud & Data'].map(label=><button type="button" key={label} className={projectFilter===label?'active':''} aria-pressed={projectFilter===label} onClick={()=>setProjectFilter(label)}>{label}<span>{(label==='All'?projects.length:projects.filter(p=>p.group===label).length).toString().padStart(2,'0')}</span></button>)}</div><span className="project-count" role="status" aria-live="polite" aria-atomic="true" aria-label={`${visibleProjectCount} of ${projects.length} projects shown`}><b>{visibleProjectCount.toString().padStart(2,'0')}</b> / {projects.length.toString().padStart(2,'0')} PROJECTS</span></div><div className="project-grid">{projects.filter(p=>projectFilter==='All'||p.group===projectFilter).map(p=><ProjectCard key={p.name} p={p} onOpen={event=>{returnFocusRef.current=event.currentTarget;setActive(p)}}/>)}</div><div className="project-endnote"><span>BUILT WITH CURIOSITY</span><span>CLICK A PROJECT TO EXPLORE <span aria-hidden="true">↗</span></span></div></section>

    <section className="section expertise reveal-on-scroll" id="expertise"><div className="section-kicker">03 / WHAT I DO</div><div className="expertise-head"><div><h2>Building useful<br/><em>digital systems.</em></h2></div><p className="section-intro">From APIs and AI prototypes to data workflows, I focus on systems that solve a real problem and can be explained, tested and improved.</p></div><div className="expertise-grid">{expertise.map(item=><article className="expertise-card" key={item.num}><div className="expertise-card-top"><span>{item.num}</span><span className="expertise-symbol">↘</span></div><small>{item.category}</small><h3>{item.title}</h3><p>{item.text}</p><div className="expertise-stack">{item.stack}</div></article>)}</div></section>

    <section className="section skills reveal-on-scroll" id="skills"><div className="section-kicker">04 / TECHNICAL STACK</div><div className="skills-head"><h2>Technologies I<br/><em>work with.</em></h2><p className="section-intro">A practical toolkit I use to design, build, test and ship working software.</p></div><div className="skills-grid">{Object.entries(skills).map(([group,items],index)=><div className="skill-box" key={group}><span className="skill-index">0{index+1}</span><h3>{group}</h3><div className="skill-tags">{items.map(x=><span key={x}>{x}</span>)}</div></div>)}</div></section>
    <section className="section education reveal-on-scroll" id="education" aria-labelledby="education-title">
      <div className="section-kicker">05 / EDUCATION</div>
      <div className="education-heading"><h2 id="education-title">Built on a strong<br/><em>foundation.</em></h2><p className="section-intro">Formal study in computer applications and statistics, extended through hands-on engineering projects.</p></div>
      <div className="education-grid">
        <article className="education-card education-card-primary"><div className="education-card-top"><span>POSTGRADUATE</span><span>2026</span></div><h3>Master of Computer Applications</h3><p>Vignan’s Lara Institute of Technology and Science</p><div className="education-card-foot"><span>Master’s degree</span><span>Completed July 2026</span></div></article>
        <article className="education-card"><div className="education-card-top"><span>UNDERGRADUATE</span><span>STATISTICS</span></div><h3>Bachelor of Science</h3><p>Acharya Nagarjuna University</p><div className="education-card-foot"><span>B.Sc. Statistics</span><span>Analytical foundation</span></div></article>
      </div>
    </section>
    <section className="section certifications reveal-on-scroll" id="certifications"><div className="section-kicker">06 / LEARNING & CREDENTIALS</div><div className="cert-heading"><h2>Keep learning.<br/><em>Keep building.</em></h2><p className="section-intro">Professional learning across AI, cloud and modern developer tooling.</p></div><div className="credential-track">{certifications.map(cert=><article className="credential-card" key={cert.name}><div className="credential-mark">{cert.mark}</div><div className="credential-detail"><small>{cert.issuer}</small><h3>{cert.name}</h3><p>{cert.note}</p></div><span className="credential-arrow" aria-hidden="true">✓</span></article>)}</div></section>
    <section className="section contact reveal-on-scroll" id="contact"><div className="contact-grid"><div><div className="section-kicker">07 / LET’S CONNECT</div><h2>Let’s build<br/><em>something useful.</em></h2><p className="contact-copy">I’m seeking entry-level opportunities in Python, backend development, applied AI and data. For relevant roles or project collaborations, reach out by email or LinkedIn.</p></div><div className="contact-links"><a className="contact-link" href="mailto:shyamprakash534@gmail.com">Email <Arrow/></a><a className="contact-link" href={resumeUrl}>Resume <Arrow/></a><a className="contact-link" href="https://www.linkedin.com/in/shyam-prakash-vemula-721029263/" target="_blank" rel="noreferrer">LinkedIn <Arrow/></a><a className="contact-link" href="https://github.com/shyamprakash534" target="_blank" rel="noreferrer">GitHub <Arrow/></a></div></div></section>
    <footer className="footer"><span>© 2026 Vemula Syam Prakash</span><span>Python · AI/ML · Cloud · Data</span><a href="#top">BACK TO TOP ↑</a></footer>
    {active&&<div className="modal project-modal" role="dialog" tabIndex={-1} aria-modal="true" aria-label={`${active.name} case study`} onClick={()=>setActive(null)}><article className="modal-card project-modal-card" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setActive(null)} aria-label="Close case study">×</button><div className="section-kicker">{active.num} / {active.tag}</div><h3>{active.name}</h3><div className="case-study-grid"><div><span className="case-study-label">WHAT IT TACKLES</span><p>{active.desc}</p></div><div><span className="case-study-label">HOW IT WORKS</span><p>{active.detail}</p></div></div>{active.sample && <section className="document-example" aria-label="Document search example">
      <h4 className="case-study-subhead">{active.sample.question}</h4>
      <p>{active.sample.answer}</p>
      <blockquote>{active.sample.passage}</blockquote>
      <p>Source: <a className="document-source" href={active.sample.url} target="_blank" rel="noreferrer">{active.sample.source}</a></p>
      <a className="pill primary" href={active.live} target="_blank" rel="noreferrer">{active.demoLabel} <Arrow/></a>
    </section>}<h4 className="case-study-subhead">Implementation highlights</h4><ul className="evidence">{active.evidence.map(x=><li key={x}>{x}</li>)}</ul><div className="chips">{active.stack.map(x=><span className="chip" key={x}>{x}</span>)}</div><div className="modal-actions">{!active.sample && <a className="pill primary" href={active.live} target="_blank" rel="noreferrer">{active.demoLabel || 'Explore live demo'} <Arrow/></a>}<a className="pill light" href={active.repo} target="_blank" rel="noreferrer">View source code <Arrow/></a></div><p className="demo-note">Demo availability may vary. Review the GitHub repository for the implementation.</p></article></div>}
  </main>
}

function ProjectCard({p,onOpen}){return <button type="button" className={`project-card project-${p.visual}`} aria-label={`Open ${p.name} case study`} onClick={onOpen} onPointerMove={event=>{if(event.pointerType==='touch')return;const rect=event.currentTarget.getBoundingClientRect();event.currentTarget.style.setProperty('--spot-x',String(event.clientX-rect.left)+'px');event.currentTarget.style.setProperty('--spot-y',String(event.clientY-rect.top)+'px')}}><div className={`project-art visual-${p.visual}`} aria-hidden="true"><span className="number">{p.num}</span>{p.featured&&<span className="featured-flag">FEATURED</span>}<ProjectVisual type={p.visual}/><span className="label">{p.metric}</span></div><div className="project-body"><div className="project-top"><div><span className="project-category">{p.group}</span><h3>{p.name}</h3></div><span className="project-arrow"><Arrow/></span></div><p>{p.desc}</p><div className="chips">{p.stack.map(x=><span className="chip" key={x}>{x}</span>)}</div><div className="project-links"><span>EXPLORE PROJECT</span><Arrow/></div></div></button>}

function ProjectVisual({type}){if(type==='terminal')return <div className="visual-ui terminal-ui"><div className="ui-top"><div className="window-dots"><i/><i/><i/></div><span>codeforge / agent-run</span><span className="ui-live"><i/>RUNNING</span></div><div className="terminal-content"><div className="terminal-steps"><span className="done">01</span><span className="done">02</span><span className="done">03</span><span>04</span><span>05</span></div><div className="code-lines"><p><b>const</b> workflow <em>=</em> <strong>await</strong> agent.run()</p><p><i>›</i> planner <b>✓</b> <span>completed</span></p><p><i>›</i> architect <b>✓</b> <span>completed</span></p><p><i>›</i> tests <b>✓</b> <span>12 passed</span></p><p className="terminal-success"><i>✓</i> review complete <span>0 blockers</span></p></div></div><div className="ui-footer"><span>MODEL PIPELINE</span><span>98ms <b>●</b> HEALTHY</span></div></div>;if(type==='network')return <div className="visual-ui network-ui"><div className="network-caption"><span>REQUEST FLOW</span><span>LIVE TOPOLOGY</span></div><div className="network-map"><div className="network-line line-a"/><div className="network-line line-b"/><div className="network-line line-c"/><div className="network-node node-client"><span>↗</span><small>CLIENT</small></div><div className="network-node node-api"><span>API</span><small>GIN</small></div><div className="network-node node-cache"><span>◈</span><small>REDIS</small></div><div className="network-node node-db"><span>▤</span><small>POSTGRES</small></div><div className="network-node node-analytics"><span>▥</span><small>EVENTS</small></div></div><div className="network-legend"><span><i/> CACHE HIT</span><span><i/> ANALYTICS STREAM</span></div></div>;if(type==='rag')return <div className="visual-ui rag-ui"><div className="rag-top"><span>GROUNDING / SESSION 08</span><span className="rag-badge">SOURCES ATTACHED</span></div><div className="rag-layout"><div className="rag-sources"><b>RETRIEVED</b><div className="source-doc active"><i>PDF</i><span>architecture.pdf<small>chunk 04 · 0.94</small></span></div><div className="source-doc"><i>TXT</i><span>notes.txt<small>chunk 12 · 0.87</small></span></div><div className="source-doc"><i>MD</i><span>readme.md<small>chunk 02 · 0.82</small></span></div></div><div className="rag-answer"><span className="answer-dot">✳</span><b>Answer grounded</b><p>Relevant context found in the source documents.</p><div className="answer-source">[1] architecture.pdf · p. 3</div><div className="answer-source">[2] notes.txt · section 2</div></div></div></div>;if(type==='pipeline')return <div className="visual-ui pipeline-ui"><div className="pipeline-head"><div><span>BUSINESS INTELLIGENCE</span><b>Commerce overview</b></div><span className="pipeline-period">LAST 30 DAYS⌄</span></div><div className="pipeline-metrics"><div><small>REVENUE TREND</small><b>+18.6%</b><span>vs. previous period</span></div><div><small>ORDER VOLUME</small><b>2,480</b><span>validated records</span></div></div><div className="bar-chart"><div className="chart-axis"><span>100</span><span>50</span><span>0</span></div><div className="bars">{[34,50,41,67,48,76,57,86,65,94,71,82].map((height,i)=><i key={i} style={{'--bar-height':height+'%'}}/>)}</div></div><div className="pipeline-stages"><span>RAW S3</span><b>→</b><span>GLUE ETL</span><b>→</b><span>ATHENA</span></div></div>;if(type==='jobs')return <div className="visual-ui jobs-ui"><div className="jobs-top"><div><span>CAREER MATCH / 2026</span><b>Recommended roles</b></div><div className="match-score"><b>92</b><small>FIT SCORE</small></div></div><div className="jobs-search"><span>⌕</span> Python · AI · Hyderabad <i>⌘ K</i></div><div className="job-row"><div className="job-mark">A</div><div><b>Python Engineer</b><small>Product & Platform · Hyderabad</small></div><span className="fit">94%</span></div><div className="job-row"><div className="job-mark">✳</div><div><b>Applied AI Associate</b><small>AI Systems · Bengaluru</small></div><span className="fit">91%</span></div><div className="job-row"><div className="job-mark">◫</div><div><b>Backend Developer</b><small>Engineering · Remote</small></div><span className="fit">87%</span></div><div className="jobs-foot"><span>RANKED BY SKILLS + LOCATION</span><span>↗</span></div></div>;if(type==='social')return <div className="visual-ui social-ui"><div className="social-top"><span>ORBIT SOCIAL / LINKEDIN</span><span className="social-state">IN REVIEW</span></div><div className="social-post"><div className="social-avatar">AI</div><div className="social-copy"><b>Draft ready</b><small>Awaiting human approval</small><p>Generate → review → approve → publish</p></div></div><div className="social-steps"><span className="is-done">01 GENERATE</span><span className="is-done">02 REVIEW</span><span className="is-pending">03 APPROVE</span></div><div className="social-footer"><span>HUMAN IN THE LOOP</span><span>DEMO MODE</span></div></div>;return <div className="visual-ui model-ui"><div className="model-top"><span>MODEL EVALUATION</span><span className="model-tag">ML / PIPELINE</span></div><div className="model-main"><div className="model-gauge"><div className="gauge-inner"><b>ML</b><small>INFERENCE</small></div></div><div className="model-readout"><small>CLASSIFIER</small><b>Random Forest</b><span>Input features <i>validated</i></span><span>Prediction <i>generated</i></span><span>Safety checks <i>enabled</i></span></div></div><div className="model-bottom"><span>MODEL OUTPUT</span><span>EDUCATIONAL DEMO ONLY</span></div></div>}
