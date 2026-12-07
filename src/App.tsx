import { useState, useEffect } from 'react';
import {
  Sun,
  Moon,
  FileText,
  Mail,
  Globe,
  Code2,
  ExternalLink,
  Play,
  Briefcase,
  GraduationCap,
  Award,
  Layers,
  Terminal,
  CheckCircle2,
  MapPin,
  Phone,
  Sparkles,
} from 'lucide-react';

interface Project {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  problemImpact: string;
  highlights: string[];
  stack: string[];
  repoUrl: string;
  videoSrc: string;
}

const PROJECTS: Project[] = [
  {
    id: 'p05',
    tag: 'P05 · Observability & Evals',
    title: 'Drift-Aware Agents',
    subtitle: 'Production AI Observability & Distribution-Shift Evaluation Platform',
    problemImpact:
      'Treats distribution shift across user inputs, tool-call patterns, LLM-judge eval scores, and citation attribution as first-class monitoring signals via OpenTelemetry.',
    highlights: [
      'Four real-time drift-detector workers running on a 5-second tick with async LLM-judge evaluations.',
      'OTel/GenAI instrumentation across Pydantic AI and Anthropic SDK agents.',
      'Dual React 19 interfaces: an engineering observability console and a multi-agent arXiv research digest.',
    ],
    stack: ['Python', 'FastAPI', 'Pydantic AI', 'Anthropic SDK', 'OpenTelemetry', 'React 19', 'TypeScript', 'Recharts'],
    repoUrl: 'https://github.com/MunjNayak/drift-aware-agents-p05',
    videoSrc: '/demos/demo_p05.mp4',
  },
  {
    id: 'p04',
    tag: 'P04 · Multi-Agent Orchestration',
    title: 'Multi-Agent Travel Planning System',
    subtitle: 'Distributed Agent2Agent (A2A) Protocol Coordinator',
    problemImpact:
      'Demonstrates framework-agnostic agent discovery and inter-agent messaging by orchestrating specialized agents across Google ADK, CrewAI, and LangGraph.',
    highlights: [
      'Google ADK master coordinator delegating tasks over standard A2A /health, /agent_card, and /chat endpoints.',
      'Specialized worker microservices for hotels (CrewAI), car rentals (LangGraph), and FX rates (LangGraph).',
      'Unified Streamlit interface generating downloadable end-to-end travel itineraries.',
    ],
    stack: ['Google ADK', 'A2A Protocol', 'CrewAI', 'LangGraph', 'OpenAI GPT-4o', 'Python', 'Streamlit'],
    repoUrl: 'https://github.com/MunjNayak/multi-agent-travel-planning-p04',
    videoSrc: '/demos/demo_p04.mp4',
  },
  {
    id: 'p03',
    tag: 'P03 · Enterprise Knowledge Graph',
    title: 'Company Brain Graph Assistant',
    subtitle: 'FalkorDB-Grounded Desktop Agent with Pre-Flight Action Authorization',
    problemImpact:
      'Unifies tickets, PRs, RFCs, and team ownership in FalkorDB—enforcing Cypher ownership checks before mutations and strictly refusing ungrounded answers.',
    highlights: [
      'Multi-hop Cypher reasoning across Ticket, Project, Person, Team, Decision, and SHA-256 hashed Sources.',
      '11 policy-controlled MCP & ToolHost tools with human-in-the-loop approvals and tenant isolation.',
      'Persistent graph memory and warm agent-to-agent handoffs built on a Rust core and Tauri v2 desktop overlay.',
    ],
    stack: ['FalkorDB', 'Cypher', 'Rust', 'Tauri v2', 'MCP', 'React', 'TypeScript', 'Docker'],
    repoUrl: 'https://github.com/MunjNayak/company-brain-graph-assistant-p-03',
    videoSrc: '/demos/demo_p03.mp4',
  },
  {
    id: 'p02',
    tag: 'P02 · Investigative GraphRAG',
    title: 'GraphRAG Investigation Engine',
    subtitle: 'Multimodal Evidence Ingestion & Case-Graph Analytical Workspace',
    problemImpact:
      'Transforms heterogeneous investigative documents into an explorable entity-relationship case graph for source-traceable reasoning and visual inspection.',
    highlights: [
      'Multimodal evidence normalization and automated entity/relationship extraction built on LightRAG.',
      'Hybrid graph-guided and vector retrieval with VLM/reranker support via OpenRouter or local Ollama.',
      'Interactive React graph explorer paired with FastAPI backend and benchmarked golden-query evaluation.',
    ],
    stack: ['LightRAG', 'Python', 'FastAPI', 'React', 'TypeScript', 'Vector + Graph RAG', 'OpenRouter'],
    repoUrl: 'https://github.com/MunjNayak/graphrag-investigation-p02',
    videoSrc: '/demos/demo_p02.mp4',
  },
  {
    id: 'p01',
    tag: 'P01 · Agentic Data Analytics',
    title: 'SQL Data Analyst Agent',
    subtitle: 'Self-Correcting Text-to-SQL State Graph with Reasoning Separation',
    problemImpact:
      'Eliminates common Text-to-SQL failures by separating natural-language query planning from SQL generation and running an automated validation/rewrite loop.',
    highlights: [
      'Stateful LangGraph workflow: table discovery → schema inspection → English plan → SQL check → execution.',
      'Automated error-checking node catches NULL handling, quoting, and join pitfalls before hitting SQLite.',
      'Interactive Streamlit analytics UI streaming live reasoning traces and query results.',
    ],
    stack: ['LangGraph', 'Python', 'SQLite', 'Streamlit', 'Prompt Engineering', 'LLMs'],
    repoUrl: 'https://github.com/MunjNayak/sql-data-analyst-p01',
    videoSrc: '/demos/demo_p01.mp4',
  },
];

const EXPERIENCE = [
  {
    role: 'Founding AI Product Manager',
    company: 'Syntar AI',
    location: 'Canada',
    period: 'Mar 2026 – Present',
    metrics: ['+30% Customer Adoption', '-40% Manual Effort', '40%+ OpEx Reduction'],
    bullets: [
      'Leading 0-to-1 AI product strategy, customer discovery, PRDs, and roadmap execution for enterprise agentic workflows.',
      'Designed and shipped production GenAI architectures combining LLMs, RAG pipelines, AI agents, and vector databases on AWS (Bedrock, Lambda, S3, API Gateway, Kubernetes).',
      'Partnering directly with the CEO and global cross-functional teams to prototype rapidly and track adoption, automation ROI, and revenue KPIs.',
    ],
  },
  {
    role: 'Product Manager – Data & AI',
    company: 'ME-DMZ',
    location: 'Canada',
    period: 'Aug 2024 – Mar 2026',
    metrics: ['100K+ Organizations Scaled', '30x Database Growth', 'Enterprise AWS + Cloudflare'],
    bullets: [
      'Built the core API-first data intelligence platform from the ground up, scaling structured industry metadata to 100K+ organizations.',
      'Owned AI product planning, model evaluation, and deployment of LLM/RAG workflows for intelligent search, classification, and automated metadata enrichment.',
      'Architected secure serverless AWS infrastructure (API Gateway, Lambda, PrivateLink, EKS) and aligned technical roadmaps with founders, customers, and investors.',
    ],
  },
  {
    role: 'Software Developer & Co-op',
    company: 'ME-DMZ',
    location: 'Canada',
    period: 'May 2023 – Aug 2024',
    metrics: ['3K → 100K Entities', 'Snowflake + Census ELT', 'Automated BI'],
    bullets: [
      'Grew core entity coverage 30x (3,000 to 100,000+ entities) and led a foundational schema redesign improving query speed and maintainability.',
      'Built a Snowflake data warehouse integrated with HubSpot and Salesforce via Census, automated MovieLabs ingestion, and delivered Power BI analytics.',
    ],
  },
];

const SKILL_GROUPS = [
  {
    category: 'AI Agents & GenAI',
    items: ['LLMs (Claude / OpenAI / Bedrock)', 'Agentic Workflows', 'LangGraph', 'CrewAI', 'Google ADK & A2A', 'MCP', 'RAG & GraphRAG', 'LLM Evals & Drift'],
  },
  {
    category: 'Cloud, Data & Backend',
    items: ['AWS (Bedrock, Lambda, EKS, S3)', 'Python', 'FastAPI', 'TypeScript & React', 'Rust & Tauri', 'FalkorDB & Cypher', 'Pinecone', 'Snowflake & SQL', 'Docker & K8s'],
  },
  {
    category: 'Product Leadership',
    items: ['0-to-1 Product Strategy', 'Roadmap & Backlog Ownership', 'Customer Discovery', 'PRDs & Specs', 'KPI & ROI Modeling', 'Cross-Functional Execution', 'Agile / Scrum'],
  },
];

export default function App() {
  const [dark, setDark] = useState<boolean>(true);
  const [activeFilter, setActiveFilter] = useState<string>('ALL');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  const filters = ['ALL', 'GraphRAG & Knowledge Graphs', 'Multi-Agent & A2A', 'Observability & Evals', 'SQL & Analytics'];

  const filteredProjects = PROJECTS.filter((p) => {
    if (activeFilter === 'ALL') return true;
    if (activeFilter === 'GraphRAG & Knowledge Graphs') return p.id === 'p02' || p.id === 'p03';
    if (activeFilter === 'Multi-Agent & A2A') return p.id === 'p03' || p.id === 'p04';
    if (activeFilter === 'Observability & Evals') return p.id === 'p05';
    if (activeFilter === 'SQL & Analytics') return p.id === 'p01';
    return true;
  });

  return (
    <div className={dark ? 'min-h-screen bg-slate-950 text-slate-100 transition-colors duration-200' : 'min-h-screen bg-slate-50 text-slate-900 transition-colors duration-200'}>
      {/* Sticky Top Navbar */}
      <header
        className={`sticky top-0 z-50 border-b backdrop-blur-md ${
          dark ? 'border-slate-800/80 bg-slate-950/85' : 'border-slate-200 bg-white/85'
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <a href="#top" className="flex items-center gap-2.5 font-semibold tracking-tight">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-sm font-bold text-white">
              MN
            </span>
            <span className="text-base sm:text-lg">Munj Bhavesh Nayak</span>
          </a>

          <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
            <a href="#projects" className="hover:text-indigo-500 transition-colors">
              AI Systems (5)
            </a>
            <a href="#experience" className="hover:text-indigo-500 transition-colors">
              Experience
            </a>
            <a href="#skills" className="hover:text-indigo-500 transition-colors">
              Capabilities
            </a>
            <a href="#education" className="hover:text-indigo-500 transition-colors">
              Education
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href="/Munj_Nayak_Resume.docx"
              download="Munj_Bhavesh_Nayak_Resume.docx"
              className="hidden items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-indigo-500 transition sm:inline-flex"
            >
              <FileText className="h-3.5 w-3.5" />
              Resume (.docx)
            </a>

            <button
              onClick={() => setDark(!dark)}
              aria-label="Toggle color theme"
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                dark
                  ? 'border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
              }`}
            >
              {dark ? <Sun className="h-3.5 w-3.5 text-amber-400" /> : <Moon className="h-3.5 w-3.5 text-indigo-600" />}
              <span>{dark ? 'Light' : 'Dark'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="top" className="mx-auto max-w-6xl px-4 pt-12 pb-14 sm:px-6 md:pt-16">
        <div className="grid items-center gap-10 md:grid-cols-12">
          <div className="md:col-span-8">
            <div
              className={`mb-4 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium ${
                dark
                  ? 'border-indigo-500/30 bg-indigo-500/10 text-indigo-300'
                  : 'border-indigo-200 bg-indigo-50 text-indigo-700'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              AI Product Manager · Technical PM (AI/ML) · GenAI Builder
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
              Shipping production <span className="text-indigo-500">AI agents, RAG systems</span> & cloud data platforms.
            </h1>

            <p className={`mt-5 text-base leading-relaxed sm:text-lg ${dark ? 'text-slate-300' : 'text-slate-600'}`}>
              I’m <strong>Munj Bhavesh Nayak</strong>—an AI Product Manager with ~5 years of experience taking Generative AI products,
              multi-agent workflows, and AWS cloud architectures from 0-to-1 discovery to measurable enterprise ROI (30% higher customer
              adoption, 40%+ operational cost reduction, and platforms scaled to 100K+ organizations).
            </p>

            {/* Primary Document & Social Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="/Munj_Nayak_Resume.docx"
                download="Munj_Bhavesh_Nayak_Resume.docx"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-indigo-500 transition"
              >
                <FileText className="h-4 w-4" />
                Download Resume (.docx)
              </a>

              <a
                href="/Munj_Nayak_Cover_Letter.docx"
                download="Munj_Bhavesh_Nayak_Cover_Letter.docx"
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
                  dark
                    ? 'border-slate-700 bg-slate-900 text-slate-100 hover:bg-slate-800'
                    : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-100'
                }`}
              >
                <FileText className="h-4 w-4 text-indigo-500" />
                Cover Letter (.docx)
              </a>

              <a
                href="https://github.com/MunjNayak"
                target="_blank"
                rel="noreferrer"
                className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-sm font-medium transition ${
                  dark
                    ? 'border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-700 hover:text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Code2 className="h-4 w-4" />
                GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/munj-bhavesh-nayak/"
                target="_blank"
                rel="noreferrer"
                className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-sm font-medium transition ${
                  dark
                    ? 'border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-700 hover:text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Globe className="h-4 w-4 text-sky-500" />
                LinkedIn
              </a>
            </div>

            {/* Quick Contact Strip */}
            <div className={`mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-indigo-500" />
                Toronto / Ottawa, Canada
              </span>
              <a href="mailto:munjbhaveshnayak@gmail.com" className="inline-flex items-center gap-1.5 hover:text-indigo-500">
                <Mail className="h-3.5 w-3.5 text-indigo-500" />
                munjbhaveshnayak@gmail.com
              </a>
              <span className="inline-flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-indigo-500" />
                +1 437-529-4391
              </span>
            </div>
          </div>

          {/* Profile Card */}
          <div className="md:col-span-4">
            <div
              className={`overflow-hidden rounded-2xl border p-4 shadow-xl ${
                dark ? 'border-slate-800 bg-slate-900/80' : 'border-slate-200 bg-white'
              }`}
            >
              <img
                src="/pic.jpeg"
                alt="Munj Bhavesh Nayak"
                className="aspect-square w-full rounded-xl object-cover"
              />
              <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                <div className={`rounded-lg p-2 ${dark ? 'bg-slate-950' : 'bg-slate-100'}`}>
                  <div className="text-base font-bold text-indigo-500">~5 Yrs</div>
                  <div className={`text-[11px] ${dark ? 'text-slate-400' : 'text-slate-500'}`}>AI & Product</div>
                </div>
                <div className={`rounded-lg p-2 ${dark ? 'bg-slate-950' : 'bg-slate-100'}`}>
                  <div className="text-base font-bold text-indigo-500">100K+</div>
                  <div className={`text-[11px] ${dark ? 'text-slate-400' : 'text-slate-500'}`}>Orgs Scaled</div>
                </div>
                <div className={`rounded-lg p-2 ${dark ? 'bg-slate-950' : 'bg-slate-100'}`}>
                  <div className="text-base font-bold text-indigo-500">5 Builds</div>
                  <div className={`text-[11px] ${dark ? 'text-slate-400' : 'text-slate-500'}`}>Live Demos</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured AI & Agent Systems */}
      <section id="projects" className={`border-t py-14 ${dark ? 'border-slate-800/80 bg-slate-900/30' : 'border-slate-200 bg-slate-100/60'}`}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-500">
                <Terminal className="h-4 w-4" />
                Hands-On AI Architecture & Demos
              </div>
              <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">Featured Agentic & GraphRAG Systems</h2>
              <p className={`mt-2 max-w-2xl text-sm ${dark ? 'text-slate-400' : 'text-slate-600'}`}>
                End-to-end systems built to solve real enterprise bottlenecks: drift observability, multi-agent A2A coordination,
                FalkorDB action validation, GraphRAG investigation, and self-correcting SQL analytics.
              </p>
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap gap-1.5">
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                    activeFilter === f
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : dark
                      ? 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
                      : 'bg-white text-slate-700 hover:bg-slate-200 border border-slate-200'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 space-y-8">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className={`overflow-hidden rounded-2xl border shadow-sm transition ${
                  dark ? 'border-slate-800 bg-slate-900/90' : 'border-slate-200 bg-white'
                }`}
              >
                <div className="grid lg:grid-cols-12">
                  {/* Demo Video Player */}
                  <div className={`flex flex-col justify-center p-4 sm:p-6 lg:col-span-6 ${dark ? 'bg-slate-950/70' : 'bg-slate-100'}`}>
                    <div className="mb-2 flex items-center justify-between text-xs font-medium">
                      <span className="inline-flex items-center gap-1.5 text-indigo-500">
                        <Play className="h-3.5 w-3.5 fill-current" />
                        Interactive Walkthrough ({project.id.toUpperCase()})
                      </span>
                      <span className={dark ? 'text-slate-500' : 'text-slate-400'}>MP4 Demo</span>
                    </div>
                    <video
                      controls
                      preload="metadata"
                      playsInline
                      className="aspect-video w-full rounded-xl border border-slate-800/40 bg-black object-contain shadow-md"
                      src={project.videoSrc}
                    >
                      Your browser does not support the video tag.
                    </video>
                  </div>

                  {/* Product & Architecture Breakdown */}
                  <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`font-mono rounded-md px-2.5 py-1 text-xs font-semibold ${
                            dark ? 'bg-indigo-500/15 text-indigo-300' : 'bg-indigo-50 text-indigo-700'
                          }`}
                        >
                          {project.tag}
                        </span>
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-500 hover:underline"
                        >
                          <Code2 className="h-3.5 w-3.5" />
                          View Source
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>

                      <h3 className="mt-3 text-xl font-bold sm:text-2xl">{project.title}</h3>
                      <p className={`text-sm font-medium ${dark ? 'text-slate-400' : 'text-slate-500'}`}>{project.subtitle}</p>

                      <p
                        className={`mt-4 rounded-xl border-l-4 border-indigo-500 px-3.5 py-2.5 text-sm ${
                          dark ? 'bg-slate-950/70 text-slate-300' : 'bg-slate-50 text-slate-700'
                        }`}
                      >
                        {project.problemImpact}
                      </p>

                      <ul className="mt-4 space-y-2 text-sm">
                        {project.highlights.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500" />
                            <span className={dark ? 'text-slate-300' : 'text-slate-700'}>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-1.5 pt-4 border-t border-slate-800/30">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className={`font-mono rounded-md px-2.5 py-1 text-xs font-medium ${
                            dark ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Product Leadership & Engineering Experience */}
      <section id="experience" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-500">
          <Briefcase className="h-4 w-4" />
          Track Record
        </div>
        <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">Product & Technical Leadership</h2>

        <div className="mt-8 space-y-6">
          {EXPERIENCE.map((exp, idx) => (
            <div
              key={idx}
              className={`rounded-2xl border p-6 sm:p-7 ${
                dark ? 'border-slate-800 bg-slate-900/70' : 'border-slate-200 bg-white'
              }`}
            >
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <div>
                  <h3 className="text-lg font-bold sm:text-xl">
                    {exp.role} · <span className="text-indigo-500">{exp.company}</span>
                  </h3>
                  <p className={`text-xs sm:text-sm ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
                    {exp.location} · {exp.period}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {exp.metrics.map((m) => (
                    <span
                      key={m}
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        dark ? 'bg-emerald-500/15 text-emerald-300' : 'bg-emerald-50 text-emerald-700'
                      }`}
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>

              <ul className="mt-4 space-y-2 text-sm">
                {exp.bullets.map((b, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                    <span className={dark ? 'text-slate-300' : 'text-slate-700'}>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Capabilities & Stack */}
      <section id="skills" className={`border-t py-14 ${dark ? 'border-slate-800/80 bg-slate-900/30' : 'border-slate-200 bg-slate-100/60'}`}>
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-500">
            <Layers className="h-4 w-4" />
            Core Stack
          </div>
          <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">Product Strategy & Technical Depth</h2>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.category}
                className={`rounded-2xl border p-6 ${
                  dark ? 'border-slate-800 bg-slate-900/80' : 'border-slate-200 bg-white'
                }`}
              >
                <h3 className="text-base font-bold text-indigo-500">{group.category}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className={`rounded-lg px-2.5 py-1 text-xs font-medium ${
                        dark ? 'bg-slate-800 text-slate-200' : 'bg-slate-100 text-slate-800'
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education & Certifications */}
      <section id="education" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-500">
              <GraduationCap className="h-4 w-4" />
              Education
            </div>
            <h2 className="mt-1 text-2xl font-bold">Academic Background</h2>

            <div className="mt-5 space-y-4">
              <div className={`rounded-2xl border p-5 ${dark ? 'border-slate-800 bg-slate-900/70' : 'border-slate-200 bg-white'}`}>
                <div className="font-bold">Master of Applied Computer Science</div>
                <div className="text-sm text-indigo-500">Concordia University · Montreal, Canada</div>
                <div className={`mt-1 text-xs ${dark ? 'text-slate-400' : 'text-slate-500'}`}>Jan 2022 – Dec 2023</div>
              </div>

              <div className={`rounded-2xl border p-5 ${dark ? 'border-slate-800 bg-slate-900/70' : 'border-slate-200 bg-white'}`}>
                <div className="font-bold">Bachelor of Engineering in Computer Science</div>
                <div className="text-sm text-indigo-500">Indus University · India</div>
                <div className={`mt-1 text-xs ${dark ? 'text-slate-400' : 'text-slate-500'}`}>May 2017 – Jun 2021</div>
              </div>
            </div>
          </div>

          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-500">
              <Award className="h-4 w-4" />
              Credentials
            </div>
            <h2 className="mt-1 text-2xl font-bold">AI & Data Certifications</h2>

            <div className={`mt-5 rounded-2xl border p-5 ${dark ? 'border-slate-800 bg-slate-900/70' : 'border-slate-200 bg-white'}`}>
              <ul className="space-y-3 text-sm">
                {[
                  'Machine Learning Specialization — DeepLearning.AI & Stanford University',
                  'AI Specialization — DeepLearning.AI',
                  'IBM Data Science Professional Certificate — IBM',
                  'Python for Everybody Specialization — University of Michigan',
                  'Google Analytics Individual Qualification (GAIQ) — Google',
                ].map((cert) => (
                  <li key={cert} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500" />
                    <span className={dark ? 'text-slate-300' : 'text-slate-700'}>{cert}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`border-t py-8 ${dark ? 'border-slate-800 bg-slate-950 text-slate-400' : 'border-slate-200 bg-white text-slate-600'}`}>
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs sm:flex-row sm:px-6 sm:text-sm">
          <div>© {new Date().getFullYear()} Munj Bhavesh Nayak · AI Product Manager & Technical Builder</div>
          <div className="flex items-center gap-4">
            <a href="/Munj_Nayak_Resume.docx" download="Munj_Bhavesh_Nayak_Resume.docx" className="hover:text-indigo-500">
              Resume (.docx)
            </a>
            <a href="/Munj_Nayak_Cover_Letter.docx" download="Munj_Bhavesh_Nayak_Cover_Letter.docx" className="hover:text-indigo-500">
              Cover Letter (.docx)
            </a>
            <a href="mailto:munjbhaveshnayak@gmail.com" className="hover:text-indigo-500">
              Email
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}




