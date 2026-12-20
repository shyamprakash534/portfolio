"use client";

import { useEffect, useRef, useState } from "react";

const reelBase = process.env.NEXT_PUBLIC_BASE_PATH || "";
const reelUrl = reelBase + "/hero-video.mp4";
const reelPoster = reelBase + "/hero-poster.jpg";
const resumeUrl =
  (process.env.NEXT_PUBLIC_BASE_PATH || "") + "/Syam_Prakash_Resume.pdf";

const projects = [
  {
    name: "NanoLink",
    featured: true,
    tag: "BACKEND / SYSTEMS",
    num: "01",
    desc: "Create a short link and matching QR code. Redis serves repeat redirects, while a separate worker processes click events.",
    stack: ["Go", "Gin", "PostgreSQL", "Redis", "ClickHouse"],
    repo: "https://github.com/shyamprakash534/nanolink1",
    metric: "DISTRIBUTED SYSTEM",
    group: "Backend",
    visual: "network",
    detail:
      "REST APIs for URL creation, redirection and QR generation with a lightweight redirect path and analytics.",
    evidence: [
      "Redis caching and rate limiting",
      "PostgreSQL + ClickHouse analytics",
      "Docker Compose, Terraform, Prometheus and Grafana",
    ],
  },
  {
    name: "Grounded RAG",
    featured: true,
    tag: "GENAI / RAG",
    num: "02",
    desc: "Search a document and trace the answer to a source passage. The included leave policy answers how many days carry over: five.",
    stack: ["Python", "FastAPI", "ChromaDB", "Ollama"],
    repo: "https://github.com/shyamprakash534/grounded-rag",
    metric: "SOURCE-GROUNDED AI",
    group: "AI & ML",
    visual: "rag",
    detail:
      "The hosted demo retrieves passages from PDF, TXT or Markdown files. The local version uses Ollama to generate answers from those passages.",
    demoLabel: "Try hosted document search",
    sample: {
      question: "How many unused leave days can I carry over?",
      answer: "Up to 5 days.",
      passage:
        "A maximum of 5 unused leave days may be carried over to the next year.",
      source: "sample-policy.txt",
      url: "https://github.com/shyamprakash534/grounded-rag/blob/main/sample-policy.txt",
    },
    evidence: [
      "Local embeddings with Ollama + ChromaDB",
      "Source citations in generated answers",
      "Unit tests and GitHub Actions CI",
    ],
  },
  {
    name: "CodeForge",
    featured: true,
    tag: "AI / GENAI",
    num: "03",
    desc: "Follow a coding request through testing and review. A failed test routes the change back for repair, and a human approval step precedes pull request creation.",
    stack: ["Python", "LangGraph", "FastAPI", "Docker"],
    repo: "https://github.com/shyamprakash534/Codeforge",
    metric: "MULTI-AGENT WORKSPACE",
    group: "AI & ML",
    visual: "terminal",
    detail:
      "Plan → research → architect → code → test → debug → review → security → approval.",
    evidence: [
      "Specialised multi-agent workflow",
      "FastAPI + Streamlit + Docker",
      "Automated tests and GitHub Actions CI",
    ],
  },
  {
    name: "AWS E-Commerce Pipeline",
    tag: "CLOUD / DATA",
    num: "04",
    desc: "An analytics dashboard with an AWS pipeline design spanning raw data, curated datasets and business insights.",
    stack: ["Streamlit", "Pandas", "S3", "Glue", "Athena"],
    repo: "https://github.com/shyamprakash534/aws-ecommerce-data-pipeline",
    metric: "ETL / ANALYTICS",
    group: "Cloud & Data",
    visual: "pipeline",
    detail:
      "CSV validation, revenue, order-volume, AOV, trends and late-delivery insights.",
    evidence: [
      "Raw S3 → Glue → curated S3 → Athena design",
      "Analytics dashboard with business KPIs",
      "GitHub Actions CI",
    ],
  },
  {
    name: "JobMatch AI",
    tag: "PYTHON / AI",
    num: "05",
    desc: "A source-first job matching product that parses resumes and ranks opportunities with weighted relevance.",
    stack: ["Python", "FastAPI", "httpx", "pypdf"],
    repo: "https://github.com/shyamprakash534/ai-job-application-tracker",
    metric: "PRODUCT ENGINEERING",
    group: "Backend",
    visual: "jobs",
    detail:
      "Upload a resume, add skills and locations, and get ranked jobs from public sources.",
    evidence: [
      "Public job APIs called server-side",
      "Weighted relevance scoring",
      "Original listing links rather than guessed application URLs",
    ],
  },
  {
    name: "Drug & Dosage Recommender",
    tag: "MACHINE LEARNING",
    num: "06",
    desc: "A Flask machine-learning prototype with rule-based safety checks. Educational demo, not medical advice.",
    stack: ["Python", "Scikit-learn", "Flask", "Gunicorn"],
    repo: "https://github.com/shyamprakash534/drug-recommendation",
    metric: "EDUCATIONAL ML DEMO",
    group: "AI & ML",
    visual: "model",
    detail:
      "End-to-end ML application from model training and inference to a web interface and PDF report.",
    evidence: [
      "Random Forest drug prediction",
      "Gradient Boosting dosage prediction",
      "Joblib model persistence and PDF reports",
    ],
  },
  {
    name: "AI Social Media Agent",
    tag: "AI / AUTOMATION",
    num: "07",
    desc: "A human-in-the-loop content workflow for generating, reviewing and approving social posts before publishing.",
    stack: [
      "Python",
      "FastAPI",
      "LangGraph",
      "Next.js",
      "Redis",
      "Celery",
      "Docker",
    ],
    repo: "https://github.com/shyamprakash534/ai-social-media-agent",
    live: "https://ai-social-media-agent-rho.vercel.app",
    metric: "HUMAN-IN-THE-LOOP AI",
    group: "AI & ML",
    visual: "social",
    detail:
      "A social content dashboard backed by a FastAPI service. The workflow creates a draft, runs review checks and pauses for a human decision. OpenAI generation, LinkedIn OAuth and Slack approvals are supported when their credentials are configured; demo publishing is the default.",
    evidence: [
      "LangGraph workflow: generate → review → human approval",
      "FastAPI endpoints for draft generation, editing, approval and rejection",
      "LinkedIn OAuth and Slack approval integration points",
      "Celery / Redis scheduling components; a separate worker is required for background publishing",
    ],
  },
];

const skills = {
  "Languages & Core": ["Python", "JavaScript", "SQL", "Go", "Statistics"],
  "AI / ML / GenAI": [
    "Scikit-learn",
    "XGBoost",
    "LangGraph",
    "RAG",
    "ChromaDB",
    "Ollama",
  ],
  "Backend & Web": ["FastAPI", "Flask", "REST APIs", "React", "Node.js"],
  "Cloud & Data": [
    "AWS",
    "S3",
    "Glue",
    "Athena",
    "Docker",
    "PostgreSQL",
    "Redis",
    "ClickHouse",
  ],
};

const certifications = [
  {
    name: "Google AI Professional Certificate",
    issuer: "Google · Coursera",
    note: "7-course professional certificate covering AI fundamentals, research, communication, content creation, data analysis and app building · Aug 8, 2026",
    mark: "AI",
  },
  {
    name: "Claude 101",
    issuer: "Anthropic",
    note: "Certificate of completion for Claude 101",
    mark: "CLAUDE",
  },
  {
    name: "AWS Cloud Practitioner",
    issuer: "Amazon Web Services",
    note: "Cloud fundamentals and core AWS concepts",
    mark: "AWS",
  },
  {
    name: "Oracle Certified Foundations Associate — Agentic AI",
    issuer: "Oracle",
    note: "Foundations credential in agentic AI · 2026",
    mark: "ORCL",
  },
];

const github = "https://github.com/shyamprakash534";
const linkedin = "https://www.linkedin.com/in/shyam-prakash-vemula-721029263/";
const email = "shyamprakash534@gmail.com";
const categories = ["All", ...new Set(projects.map((p) => p.group))];
function LinkOut({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}{" "}
      <span aria-hidden="true">
        <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
          <path
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            d="M3 13L13 3M3 3H13V13"
          />
        </svg>
      </span>
    </a>
  );
}

export default function Home() {
  const [filter, change] = useState("All");
  const [selected, select] = useState("01");
  const [menu, toggle] = useState(false);
  const reel = useRef(null);
  const film = useRef(null);
  useEffect(() => {
    const escape = (e) => {
      if (e.key === "Escape") toggle(false);
    };
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, []);
  return (
    <main>
      <a className="skip" href="#work">
        Skip to projects
      </a>
      <section id="top">
        <div className="shot" />
        <div className="light" />
        <header>
          <a className="logo" href="#top" aria-label="Syam Prakash home">
            SP<i>.</i>
          </a>
          <nav
            className={menu ? "open" : ""}
            id="links"
            onClick={() => toggle(false)}
          >
            <a href="#work">Work</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
          <div className="resume">
            <LinkOut href={github}>GitHub</LinkOut>
          </div>
          <button
            className="mobile"
            aria-expanded={menu}
            aria-controls="links"
            onClick={() => toggle(!menu)}
          >
            {menu ? "Close ×" : "Menu ☰"}
          </button>
        </header>
        <div className="intro">
          <div className="label">
            <b />
            Master’s Graduate · 2026
          </div>
          <h1>
            Syam
            <br />
            Prakash<i>.</i>
          </h1>
          <p>
            I build Python applications, AI-powered tools and cloud data pipelines. Currently seeking my first opportunity in tech.
          </p>
          <div className="actions">
            <a className="primary" href="#work">
              Explore Projects <span>↓</span>
            </a>
            <LinkOut href={resumeUrl}>View Résumé</LinkOut>
            <button
              className="play"
              onClick={() => {
                reel.current.showModal();
                film.current.currentTime = 0;
                film.current.play().catch(() => {});
              }}
            >
              <em>
                <svg
                  width="13"
                  height="14"
                  viewBox="0 0 13 14"
                  aria-hidden="true"
                >
                  <path fill="currentColor" d="M1 1L12 7 1 13Z" />
                </svg>
              </em>{" "}
              Play Reel
            </button>
          </div>
        </div>
        <div className="strip label">
          <span>
            <u />
            Open to opportunities
          </span>
          <div />
          <span>India</span>
        </div>
      </section>
      <dialog
        ref={reel}
        aria-label="Portfolio reel"
        onClick={(e) => {
          if (e.target === reel.current) reel.current.close();
        }}
        onClose={() => film.current.pause()}
      >
        <button onClick={() => reel.current.close()}>Close ×</button>
        <video
          ref={film}
          controls
          playsInline
          preload="none"
          poster={reelPoster}
        >
          <source src={reelUrl} type="video/mp4" />
          <source src={reelBase + "/hero-reel.webm"} type="video/webm" />
        </video>
      </dialog>
      <section id="work" className="panel">
        <div className="label">
          <b />
          01 / Projects
        </div>
        <h2>
          Selected work<i>.</i>
        </h2>
        <div className="filters">
          {categories.map((c) => (
            <button
              key={c}
              aria-pressed={filter === c}
              onClick={() => {
                change(c);
                select(projects.find((p) => c === "All" || p.group === c).num);
              }}
            >
              {c}
            </button>
          ))}
        </div>
        {projects
          .filter((p) => filter === "All" || filter === p.group)
          .map((p) => (
            <article key={p.num}>
              <h3>
                <button
                  className="row"
                  aria-controls={"case" + p.num}
                  aria-expanded={selected === p.num}
                  onClick={() => select(selected === p.num ? "" : p.num)}
                >
                  <small>{p.num}</small>
                  {p.name}
                  <small>{p.group}</small>
                  <i>{selected === p.num ? "−" : "+"}</i>
                </button>
              </h3>
              <div hidden={selected !== p.num} id={"case" + p.num}>
                <div className="case">
                  <Sample p={p} />
                  <div>
                    <p>{p.desc}</p>
                    <ul>
                      {p.evidence.map((e) => (
                        <li key={e}>{e}</li>
                      ))}
                    </ul>
                    <p className="stack">{p.stack.join(" · ")}</p>
                    <div className="actions">
                      {p.num === "07" && <LinkOut href={p.live}>View demo</LinkOut>}
                      <LinkOut href={p.repo}>Source code</LinkOut>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
      </section>
      <section className="panel" id="about">
        <div className="label">
          <b />
          02 / About
        </div>
        <h2>
          Behind the code<i>.</i>
        </h2>
        <div className="bio">
          <div>
            <h3>I’m Syam Prakash Vemula.</h3>
            <p>
              I studied statistics before moving into software development. I
              like working on the parts of an application that explain how it
              behaves, from tracing a generated answer back to a document to
              following a click through a redirect service.
            </p>
            <h4>Education</h4>
            <p>
              Master of Computer Applications · 2026
              <br />
              Vignan’s Lara Institute of Technology and Science
            </p>
            <p>
              B.Sc. Statistics
              <br />
              Acharya Nagarjuna University
            </p>
            <LinkOut href={resumeUrl}>View résumé</LinkOut>
          </div>
          <div>
            {Object.entries(skills).map(([k, v]) => (
              <div key={k}>
                <h4>{k}</h4>
                <p>{v.join(" · ")}</p>
              </div>
            ))}
            <details>
              <summary>Certifications ({certifications.length})</summary>
              {certifications.map((c) => (
                <p key={c.name}>
                  {c.name}
                  <br />
                  <small>{c.issuer}</small>
                </p>
              ))}
            </details>
          </div>
        </div>
      </section>
      <footer id="contact">
        <div className="label">
          <b />
          03 / Contact
        </div>
        <h2>
          Let’s talk<i>.</i>
        </h2>
        <a href={"mailto:" + email}>
          {email}{" "}
          <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
            <path
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              d="M3 13L13 3M3 3H13V13"
            />
          </svg>
        </a>
        <div className="social">
          <LinkOut href={github}>GitHub</LinkOut>
          <LinkOut href={linkedin}>LinkedIn</LinkOut>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </main>
  );
}

function Sample({p}) {
  const [on, setOn] = useState(false);
  const values = on ? [30,52,24,48,36,55,62] : [4200,5100,3500,6300,5700,6900,8400];
  const actions = {
    network:["Visit again","Clear sample cache"], rag:["Show source passage","Hide source passage"],
    terminal:["Simulate a fix","Reset tests"], pipeline:["Show orders","Show revenue"],
    jobs:["Try data skills","Try Python skills"], model:["Trigger a rule","Reset checks"],
    social:["Approve sample","Reset sample"]
  };
  const flow = items => <div className="flow">{items.map(item=><span key={item}>{item}</span>)}</div>;
  return <div className={"preview sample-"+p.visual}>
    <div className="cap"><span>{p.name}</span>Interactive sample</div>
    <div className="screen" aria-live="polite">
      {p.visual==="network" && <><code>GET /s/launch</code>{flow(on?["Browser","Go API","Redis"]:["Browser","Go API","Redis","PostgreSQL"])}<strong>{on?"Cache hit · Read from Redis":"Cache miss · Read the stored URL"}</strong><p>302 redirect → /projects/launch</p></>}
      {p.visual==="rag" && <><p className="query">{p.sample.question}</p><strong>{p.sample.answer}</strong>{on && <blockquote>{p.sample.passage}<br/>{p.sample.source}</blockquote>}</>}
      {p.visual==="terminal" && <><code>$ run tests / redirect</code><pre>{'✓  valid URL\n'+(on?'✓':'×')+'  expired link\n✓  missing slug'}</pre>{flow(on?["Tests","Passed"]:["Tests","Debug","Retest"])}</>}
      {p.visual==="pipeline" && <><strong>{on?"Orders · ":"Revenue · ₹"}{values.reduce((a,b)=>a+b,0).toLocaleString("en-IN")}</strong><div className="bars" aria-label="Seven days of sample data">{values.map((v,i)=><div key={i} style={{height:v/Math.max(...values)*100+"%"}} title={String(v)}><span>{"MTWTFSS"[i]}</span></div>)}</div>{flow(["S3","Glue","Athena"])}</>}
      {p.visual==="jobs" && <><code>{on?"SQL + Power BI":"Python + FastAPI"}</code>{(on?[["Data Analyst",93],["Python Engineer",46]]:[["Python Engineer",91],["Data Analyst",42]]).map(([role,score],i)=><div className="rank" key={role}><span>0{i+1}</span>{role}<strong>{score}%</strong></div>)}</>}
      {p.visual==="model" && <><code>Model pipeline</code><div className="models"><span>Random Forest<br/><b>Classification</b></span><span>Gradient Boosting<br/><b>Regression</b></span></div>{flow(["Predictions","Rule checks",on?"Review":"PDF"])}<p>{on?"Rule triggered. Report withheld.":"Sample checks passed. Report generated."}</p></>}
      {p.visual==="social" && <><code>Post review queue</code><blockquote>We just launched document search. Open a citation to check the exact passage behind an answer.</blockquote>{flow(["Draft","Review",on?"Approved":"Pending"])}</>}
      <button type="button" onClick={()=>setOn(!on)}>{actions[p.visual][Number(on)]} <span aria-hidden="true">↻</span></button>
    </div>
  </div>
}
