import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  BrainCircuit,
  BriefcaseBusiness,
  CalendarClock,
  Code2,
  Cpu,
  Database,
  FlaskConical,
  GraduationCap,
  Mail,
  MapPin,
  Rocket,
  Send,
  ServerCog,
  ShieldCheck,
  Sparkles,
  Wrench
} from "lucide-react";

const API_BASE = import.meta.env.VITE_API_URL || "";

const iconMap = {
  expertise: BrainCircuit,
  stack: Cpu,
  tools: Wrench,
  experience: BriefcaseBusiness,
  projects: Rocket,
  certifications: BadgeCheck,
  publications: FlaskConical,
  education: GraduationCap
};

const fallbackData = {
  siteName: "waniaspace.com",
  person: {
    name: "Wania Yousaf",
    title: "AI Engineer and Product Designer",
    location: "Pakistan",
    availability: "Available for AI product roles and consulting",
    email: "hello@waniaspace.com"
  },
  hero: {
    strapline: "Designing intelligent systems with premium user experiences.",
    summary:
      "I build production AI applications end-to-end: data pipelines, model development, MLOps automation, and polished interfaces that users actually love.",
    ctas: [
      { label: "Start a Project", href: "#contact" },
      { label: "View Work", href: "#projects" }
    ]
  },
  metrics: [
    { label: "AI Products Shipped", value: "18+" },
    { label: "Models Deployed", value: "45+" },
    { label: "Latency Reduction", value: "62%" },
    { label: "Global Users Reached", value: "1.2M+" }
  ],
  sections: [
    {
      key: "expertise",
      title: "AI Engineering Expertise",
      items: [
        "Generative AI app architecture, prompt systems, and evaluation pipelines",
        "LLM integrations with vector search, retrieval augmentation, and tool calling",
        "Classical ML and deep learning for recommendation, NLP, and forecasting",
        "End-to-end MLOps: experiment tracking, CI/CD, model monitoring, and rollback",
        "Responsible AI: guardrails, bias checks, adversarial testing, and secure inference"
      ]
    },
    {
      key: "stack",
      title: "Core AI and Backend Stack",
      items: [
        "Python, FastAPI, Node.js, TypeScript",
        "PyTorch, TensorFlow, scikit-learn, XGBoost",
        "LangChain, LlamaIndex, OpenAI APIs, Hugging Face",
        "PostgreSQL, Redis, MongoDB, pgvector",
        "Docker, Kubernetes, GitHub Actions, Terraform"
      ]
    },
    {
      key: "tools",
      title: "Design and Product Tooling",
      items: [
        "Figma for design systems, high-fidelity prototypes, and component governance",
        "Framer Motion, Tailwind CSS, and accessibility-first interface implementation",
        "Product analytics with event instrumentation and funnel diagnosis",
        "Notion roadmapping and sprint planning for cross-functional delivery"
      ]
    }
  ],
  experience: [
    {
      role: "Senior AI Engineer",
      company: "Intelligent Systems Lab",
      period: "2024 - Present",
      highlights: [
        "Led architecture for an AI assistant platform serving enterprise support teams.",
        "Deployed retrieval-augmented workflows that improved answer precision by 39%.",
        "Implemented model observability and fail-safe routing to maintain SLA targets."
      ]
    },
    {
      role: "Machine Learning Engineer",
      company: "Digital Product Studio",
      period: "2022 - 2024",
      highlights: [
        "Built forecasting and anomaly detection models for operations and finance teams.",
        "Cut inference costs by building dynamic model routing and caching layers.",
        "Collaborated with design to ship AI features with transparent user feedback states."
      ]
    }
  ],
  projects: [
    {
      name: "Clinical Intelligence Co-Pilot",
      summary:
        "An AI assistant for healthcare teams with retrieval, summarization, and compliance-aware answer generation.",
      stack: "FastAPI, GPT APIs, Vector DB, React",
      impact: "Reduced manual triage time by 48%."
    },
    {
      name: "AI Risk Detection Engine",
      summary:
        "Real-time fraud and anomaly scoring pipeline with explainable outputs for analysts.",
      stack: "Python, XGBoost, Kafka, Redis",
      impact: "Improved fraud catch rate by 31% while lowering false positives."
    },
    {
      name: "Demand Forecasting Suite",
      summary:
        "Multi-horizon forecasting toolkit with auto-retraining and drift alerts.",
      stack: "PyTorch, Airflow, PostgreSQL, Docker",
      impact: "Saved teams 120+ planning hours per month."
    }
  ],
  certifications: [
    "Machine Learning Specialization",
    "Deep Learning Specialization",
    "MLOps Engineering Professional",
    "Cloud AI Engineer Certification"
  ],
  publications: [
    "Efficient Retrieval Pipelines for Domain-Specific LLM Assistants",
    "Human-Centered Prompt Evaluation in Production AI Products",
    "Monitoring Drift and Trust Signals in High-Stakes AI Interfaces"
  ],
  education: [
    "BS in Computer Science",
    "Advanced coursework in AI, Statistics, and Human-Computer Interaction"
  ]
};

function App() {
  const [portfolio, setPortfolio] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [contact, setContact] = useState({ name: "", email: "", message: "" });
  const [submitState, setSubmitState] = useState({ type: "idle", message: "" });

  const fireflies = useMemo(
    () =>
      Array.from({ length: 18 }, (_, index) => ({
        id: index + 1,
        left: (index * 13 + 7) % 100,
        top: (index * 17 + 11) % 100,
        size: 6 + (index % 4),
        duration: 18 + (index % 6) * 4,
        delay: (index % 5) * 1.5
      })),
    []
  );

  useEffect(() => {
    let active = true;

    async function loadPortfolio() {
      try {
        const res = await fetch(`${API_BASE}/api/portfolio`);
        if (!res.ok) {
          throw new Error("Could not load portfolio data.");
        }
        const data = await res.json();
        if (active) {
          setPortfolio(data);
          setError("");
        }
      } catch {
        if (active) {
          setPortfolio(fallbackData);
          setError("Live backend unavailable, showing local portfolio preview.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadPortfolio();

    return () => {
      active = false;
    };
  }, []);

  const data = portfolio || fallbackData;

  async function handleContactSubmit(event) {
    event.preventDefault();
    setSubmitState({ type: "loading", message: "Sending..." });

    try {
      const res = await fetch(`${API_BASE}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contact)
      });

      const payload = await res.json();

      if (!res.ok) {
        throw new Error(payload.error || "Unable to send message right now.");
      }

      setSubmitState({ type: "success", message: payload.message || "Message sent." });
      setContact({ name: "", email: "", message: "" });
    } catch (submitError) {
      setSubmitState({
        type: "error",
        message: submitError.message || "Unable to send message right now."
      });
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-900 text-slate-100">
      <div className="blueprint-grid absolute inset-0 opacity-70" aria-hidden="true" />
      <div className="warm-gradient-glow glow-1" aria-hidden="true" />
      <div className="warm-gradient-glow glow-2" aria-hidden="true" />
      <FireflyLayer fireflies={fireflies} />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <header className="rounded-[2rem] border border-maroon-300/30 bg-slate-900/75 p-6 shadow-[0_0_0_1px_rgba(255,255,255,0.05),0_30px_80px_rgba(27,9,19,0.45)] backdrop-blur-xl sm:p-8">
          <nav className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-maroon-300/35 bg-maroon-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-maroon-100">
              <Sparkles size={14} />
              {data.siteName}
            </div>

            <div className="flex flex-wrap gap-2">
              <PillLink href="#projects">Projects</PillLink>
              <PillLink href="#experience">Experience</PillLink>
              <PillLink href="#contact">Contact</PillLink>
            </div>
          </nav>

          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-sky-300/35 bg-sky-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-sky-100">
                <ShieldCheck size={14} />
                AI Engineer Portfolio Resume
              </p>

              <h1 className="text-balance text-4xl font-extrabold tracking-[-0.04em] text-white sm:text-5xl">
                {data.person.name}
              </h1>

              <p className="mt-3 text-lg font-semibold tracking-[-0.02em] text-maroon-50/95">{data.person.title}</p>

              <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">{data.hero.summary}</p>

              <div className="mt-6 flex flex-wrap gap-3">
                {data.hero.ctas.map((cta) => (
                  <a
                    key={cta.label}
                    href={cta.href}
                    className="group inline-flex items-center gap-2 rounded-full border border-maroon-200/40 bg-maroon-400/20 px-5 py-3 text-sm font-semibold text-maroon-50 transition hover:border-maroon-100 hover:bg-maroon-300/30"
                  >
                    {cta.label}
                    <ArrowRight size={16} className="transition group-hover:translate-x-1" />
                  </a>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-2 text-xs font-medium text-slate-300">
                <span className="rounded-full border border-slate-600 bg-slate-800/80 px-4 py-2">{data.person.availability}</span>
                <span className="rounded-full border border-slate-600 bg-slate-800/80 px-4 py-2 inline-flex items-center gap-2">
                  <MapPin size={14} />
                  {data.person.location}
                </span>
                <span className="rounded-full border border-slate-600 bg-slate-800/80 px-4 py-2 inline-flex items-center gap-2">
                  <Mail size={14} />
                  {data.person.email}
                </span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="mx-auto flex h-44 w-44 items-center justify-center rounded-full border border-maroon-200/40 bg-gradient-to-b from-maroon-300/35 to-slate-900 shadow-[0_0_50px_rgba(255,196,112,0.25)]">
                <div className="flex h-36 w-36 items-center justify-center rounded-full border border-white/20 bg-slate-900/90">
                  <span className="text-4xl font-black tracking-[-0.06em] text-maroon-100">WY</span>
                </div>
              </div>

              <p className="text-center text-sm font-medium text-maroon-50/90">{data.hero.strapline}</p>
            </div>
          </div>
        </header>

        <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {data.metrics.map((metric) => (
            <CardShell key={metric.label}>
              <p className="text-2xl font-extrabold tracking-[-0.03em] text-white">{metric.value}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.14em] text-slate-300">{metric.label}</p>
            </CardShell>
          ))}
        </section>

        {error ? (
          <div className="mt-6 rounded-2xl border border-amber-300/35 bg-amber-300/10 px-4 py-3 text-sm text-amber-100">{error}</div>
        ) : null}

        {loading ? (
          <div className="mt-8 rounded-2xl border border-slate-700 bg-slate-800/60 px-6 py-10 text-center text-slate-300">Loading portfolio...</div>
        ) : (
          <main className="mt-8 space-y-8">
            <section className="grid gap-6 lg:grid-cols-3">
              {data.sections.map((section) => {
                const Icon = iconMap[section.key] || Code2;
                return (
                  <CardShell key={section.title}>
                    <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-maroon-200/35 bg-maroon-300/15 text-maroon-100">
                      <Icon size={18} />
                    </div>
                    <h2 className="text-lg font-bold tracking-[-0.03em] text-white">{section.title}</h2>
                    <ul className="mt-4 space-y-3 text-sm text-slate-300">
                      {section.items.map((item) => (
                        <li key={item} className="leading-6">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </CardShell>
                );
              })}
            </section>

            <section id="experience" className="grid gap-6 lg:grid-cols-2">
              <CardShell>
                <SectionHeading icon={BriefcaseBusiness} title="Experience" />
                <div className="mt-5 space-y-5">
                  {data.experience.map((exp) => (
                    <article key={`${exp.role}-${exp.company}`} className="rounded-2xl border border-slate-700/70 bg-slate-900/60 p-4">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <h3 className="text-base font-bold tracking-[-0.02em] text-white">{exp.role}</h3>
                        <span className="rounded-full border border-slate-600 px-3 py-1 text-xs text-slate-300">{exp.period}</span>
                      </div>
                      <p className="mt-1 text-sm font-medium text-maroon-100">{exp.company}</p>
                      <ul className="mt-3 space-y-2 text-sm text-slate-300">
                        {exp.highlights.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
              </CardShell>

              <CardShell id="projects">
                <SectionHeading icon={Rocket} title="Selected AI Projects" />
                <div className="mt-5 space-y-5">
                  {data.projects.map((project) => (
                    <article key={project.name} className="rounded-2xl border border-slate-700/70 bg-slate-900/60 p-4">
                      <h3 className="text-base font-bold tracking-[-0.02em] text-white">{project.name}</h3>
                      <p className="mt-2 text-sm leading-6 text-slate-300">{project.summary}</p>
                      <p className="mt-3 text-xs uppercase tracking-[0.12em] text-sky-200">{project.stack}</p>
                      <p className="mt-2 text-sm font-semibold text-maroon-100">{project.impact}</p>
                    </article>
                  ))}
                </div>
              </CardShell>
            </section>

            <section className="grid gap-6 lg:grid-cols-3">
              <CardShell>
                <SectionHeading icon={Award} title="Certifications" />
                <TagList items={data.certifications} />
              </CardShell>

              <CardShell>
                <SectionHeading icon={FlaskConical} title="Publications" />
                <TagList items={data.publications} />
              </CardShell>

              <CardShell>
                <SectionHeading icon={GraduationCap} title="Education" />
                <TagList items={data.education} />
              </CardShell>
            </section>

            <section id="contact" className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
              <CardShell>
                <SectionHeading icon={ServerCog} title="Backend and Delivery" />
                <ul className="mt-4 space-y-3 text-sm text-slate-300">
                  <li>Secure Express API with validation, rate limiting, and helmet headers.</li>
                  <li>Message endpoint to store portfolio inquiries.</li>
                  <li>Responsive React frontend with reusable component architecture.</li>
                  <li>Deployment-ready for Vercel (frontend) + Render/Railway (backend).</li>
                  <li>Google indexing path through Search Console and sitemap submission.</li>
                </ul>

                <div className="mt-5 rounded-2xl border border-slate-700/70 bg-slate-900/60 p-4">
                  <h3 className="text-sm font-semibold uppercase tracking-[0.15em] text-slate-200">Portfolio Prompt</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-300">
                    Create a premium, responsive single-page AI engineer portfolio for Wania Yousaf, branded as
                    waniaspace.com. Use dark-mode-first styling with slate-900 foundations, blueprint accents, and a
                    warm luxury maroon highlight system. Typography must be clean, high-contrast sans-serif with tight
                    letter spacing and editorial hierarchy. Use stadium-pill buttons/tags, circular avatar treatment,
                    and soft yellow-white glowing fireflies drifting slowly across the layout. Include hero, metrics,
                    AI expertise, stack, experience, projects, certifications, publications, education, and a contact
                    form connected to a secure backend endpoint.
                  </p>
                </div>
              </CardShell>

              <CardShell>
                <SectionHeading icon={Send} title="Contact Wania" />
                <form onSubmit={handleContactSubmit} className="mt-4 space-y-4">
                  <InputField
                    label="Your Name"
                    value={contact.name}
                    onChange={(value) => setContact((prev) => ({ ...prev, name: value }))}
                    placeholder="Type your name"
                  />
                  <InputField
                    label="Email"
                    type="email"
                    value={contact.email}
                    onChange={(value) => setContact((prev) => ({ ...prev, email: value }))}
                    placeholder="name@example.com"
                  />
                  <TextAreaField
                    label="Project Message"
                    value={contact.message}
                    onChange={(value) => setContact((prev) => ({ ...prev, message: value }))}
                    placeholder="Tell me what you want to build"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full border border-maroon-100/45 bg-maroon-300/25 px-5 py-3 text-sm font-semibold text-maroon-50 transition hover:border-maroon-100 hover:bg-maroon-300/40"
                    disabled={submitState.type === "loading"}
                  >
                    <Send size={16} />
                    {submitState.type === "loading" ? "Sending..." : "Send Message"}
                  </button>
                </form>

                {submitState.type !== "idle" ? (
                  <p
                    className={`mt-4 rounded-xl border px-4 py-2 text-sm ${
                      submitState.type === "success"
                        ? "border-emerald-300/40 bg-emerald-300/10 text-emerald-100"
                        : submitState.type === "error"
                          ? "border-rose-300/40 bg-rose-300/10 text-rose-100"
                          : "border-slate-600 bg-slate-700/40 text-slate-200"
                    }`}
                  >
                    {submitState.message}
                  </p>
                ) : null}
              </CardShell>
            </section>
          </main>
        )}

        <footer className="mt-10 border-t border-slate-700/80 pt-6 text-center text-xs uppercase tracking-[0.16em] text-slate-400">
          {data.siteName} • Crafted by {data.person.name}
        </footer>
      </div>
    </div>
  );
}

function CardShell({ children, id }) {
  return (
    <section
      id={id}
      className="rounded-[1.8rem] border border-maroon-200/25 bg-slate-900/75 p-5 shadow-[0_20px_45px_rgba(0,0,0,0.3)] backdrop-blur-xl sm:p-6"
    >
      {children}
    </section>
  );
}

function SectionHeading({ icon: Icon, title }) {
  return (
    <div className="flex items-center gap-3">
      <div className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-sky-300/35 bg-sky-300/10 text-sky-100">
        <Icon size={18} />
      </div>
      <h2 className="text-lg font-bold tracking-[-0.03em] text-white">{title}</h2>
    </div>
  );
}

function TagList({ items }) {
  return (
    <div className="mt-4 flex flex-wrap gap-2">
      {items.map((item) => (
        <span
          key={item}
          className="rounded-full border border-slate-600 bg-slate-800/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-slate-200"
        >
          {item}
        </span>
      ))}
    </div>
  );
}

function PillLink({ href, children }) {
  return (
    <a
      href={href}
      className="rounded-full border border-slate-600 bg-slate-800/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-slate-200 transition hover:border-maroon-100/40 hover:text-maroon-100"
    >
      {children}
    </a>
  );
}

function InputField({ label, type = "text", value, onChange, placeholder }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.15em] text-slate-300">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full rounded-full border border-slate-600 bg-slate-800/80 px-4 py-3 text-sm text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-maroon-100/50 focus:ring-2 focus:ring-maroon-200/20"
        required
      />
    </label>
  );
}

function TextAreaField({ label, value, onChange, placeholder }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.15em] text-slate-300">{label}</span>
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        rows={5}
        className="w-full rounded-3xl border border-slate-600 bg-slate-800/80 px-4 py-3 text-sm text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-maroon-100/50 focus:ring-2 focus:ring-maroon-200/20"
        required
      />
    </label>
  );
}

function FireflyLayer({ fireflies }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {fireflies.map((fly) => (
        <span
          key={fly.id}
          className="firefly"
          style={{
            left: `${fly.left}%`,
            top: `${fly.top}%`,
            width: `${fly.size}px`,
            height: `${fly.size}px`,
            animationDuration: `${fly.duration}s`,
            animationDelay: `${fly.delay}s`
          }}
        />
      ))}
    </div>
  );
}

export default App;
