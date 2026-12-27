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
    desc: "Distributed URL shortener with Redis caching, rate limiting, async analytics, and full observability stack.",
    stack: ["Go", "Gin", "PostgreSQL", "Redis", "ClickHouse"],
    repo: "https://github.com/shyamprakash534/nanolink1",
    live: "https://nanolink1.onrender.com",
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
    desc: "Local-first RAG knowledge base with document upload, semantic search, and source-backed answers.",
    stack: ["Python", "FastAPI", "ChromaDB", "Ollama"],
    repo: "https://github.com/shyamprakash534/grounded-rag",
    live: "https://grounded-rag-oww5.onrender.com",
    metric: "SOURCE-GROUNDED AI",
    group: "AI & ML",
    visual: "rag",
    detail:
      "The hosted demo retrieves passages from PDF, TXT or Markdown files. The local version uses Ollama to generate answers from those passages.",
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
    desc: "Multi-agent software factory with testing, repair loops, security gates, and human approval before PRs.",
    stack: ["Python", "LangGraph", "FastAPI", "Docker"],
    repo: "https://github.com/shyamprakash534/Codeforge",
    live: "https://codeforge-3l85.onrender.com",
    metric: "MULTI-AGENT WORKSPACE",
    group: "AI & ML",
    visual: "terminal",
    detail:
      "Plan \u2192 research \u2192 architect \u2192 code \u2192 test \u2192 debug \u2192 review \u2192 security \u2192 approval.",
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
    desc: "AWS-style analytics pipeline with Streamlit dashboard for revenue, AOV, category, and delivery insights.",
    stack: ["Streamlit", "Pandas", "S3", "Glue", "Athena"],
    repo: "https://github.com/shyamprakash534/aws-ecommerce-data-pipeline",
    live: "https://aws-ecommerce-data-pipeline.onrender.com",
    metric: "ETL / ANALYTICS",
    group: "Cloud & Data",
    visual: "pipeline",
    detail:
      "CSV validation, revenue, order-volume, AOV, trends and late-delivery insights.",
    evidence: [
      "Raw S3 \u2192 Glue \u2192 curated S3 \u2192 Athena design",
      "Analytics dashboard with business KPIs",
      "GitHub Actions CI",
    ],
  },
  {
    name: "JobMatch AI",
    tag: "PYTHON / AI",
    num: "05",
    desc: "Resume parsing and weighted job matching with source-first ranking from public listings.",
    stack: ["Python", "FastAPI", "httpx", "pypdf"],
    repo: "https://github.com/shyamprakash534/ai-job-application-tracker",
    live: "https://ai-job-application-tracker-o9vp.onrender.com",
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
    desc: "Educational ML prototype with Random Forest + Gradient Boosting, SHAP, and safety rules. Not medical advice.",
    stack: ["Python", "Scikit-learn", "Flask", "Gunicorn"],
    repo: "https://github.com/shyamprakash534/drug-recommendation",
    live: "https://drug-recommendation-5uxr.onrender.com",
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
    desc: "Human-in-the-loop content workflow for generating, reviewing and approving social posts.",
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
      "A social content dashboard backed by a FastAPI service. The workflow creates a draft, runs review checks and pauses for a human decision.",
    evidence: [
      "LangGraph workflow: generate \u2192 review \u2192 human approval",
      "FastAPI endpoints for draft generation, editing, approval and rejection",
      "LinkedIn OAuth and Slack approval integration points",
      "Celery / Redis scheduling components",
    ],
  },
];
