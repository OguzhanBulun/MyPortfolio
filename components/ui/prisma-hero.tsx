"use client";

import { useEffect, useState } from "react";

interface IconProps { name: string; size?: number }

function Icon({ name, size = 16 }: IconProps) {
  const s = {
    fill: "none" as const,
    stroke: "currentColor" as const,
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  switch (name) {
    case "mail":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" {...s}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M3 7l9 6 9-6" />
        </svg>
      );
    case "phone":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" {...s}>
          <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z" />
        </svg>
      );
    case "pin":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" {...s}>
          <path d="M12 21s-7-7.5-7-12a7 7 0 1 1 14 0c0 4.5-7 12-7 12z" />
          <circle cx="12" cy="9" r="2.5" />
        </svg>
      );
    case "code":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" {...s}>
          <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 5l-4 14" />
        </svg>
      );
    case "link":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" {...s}>
          <path d="M10 14a4 4 0 0 1 0-6l3-3a4 4 0 1 1 6 6l-1.5 1.5" />
          <path d="M14 10a4 4 0 0 1 0 6l-3 3a4 4 0 1 1-6-6l1.5-1.5" />
        </svg>
      );
    case "arrow":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" {...s}>
          <path d="M5 12h14M13 5l7 7-7 7" />
        </svg>
      );
    case "spark":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" {...s}>
          <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8" />
        </svg>
      );
    default:
      return null;
  }
}

const PROJECTS = [
  {
    org: "THY Technology",
    name: "MARS",
    when: "Aug 2024 — Present",
    desc: "Aircraft maintenance billing system handling labor costs, maintenance directives, and currency conversions with heavy DB workloads.",
    tags: [".NET Core", "Oracle", "React", "MVC"],
  },
  {
    org: "THY Technology",
    name: "MARS / Child Apps",
    when: "Aug 2024 — Present",
    desc: "Specialized invoice calculation apps for WAT, Brake Systems, Landing Gear, and Flex domains.",
    tags: [".NET Core", "Oracle", "React"],
  },
  {
    org: "THY Technology",
    name: "Purchase Mgmt Portal",
    when: "May — Aug 2024",
    desc: "Catalog pricing system for aircraft parts from Airbus, Boeing, and Aeroxchange.",
    tags: [".NET Core", "React + TS"],
  },
  {
    org: "THY Technology",
    name: "Aerolink",
    when: "May — Aug 2024",
    desc: "Supplier-facing portal for price research and negotiation, auto-forwarding responses to PMP.",
    tags: [".NET Core", "React + TS"],
  },
  {
    org: "Efectura Software",
    name: "CCI — Coca-Cola",
    when: "Sep 2023 — Apr 2024",
    desc: "Campaign management, loyalty points system, and account integration platform.",
    tags: [".NET Core", "Microservices"],
  },
  {
    org: "Efectura Software",
    name: "SILK-PAY",
    when: "May 2023 — Apr 2024",
    desc: "Multi-bank payment gateway with card management, transfers, bill payments, and multi-currency support.",
    tags: [".NET", "Microservices", "RabbitMQ"],
  },
  {
    org: "Efectura Software",
    name: "MEY · Diageo",
    when: "May 2023 — Apr 2024",
    desc: "Regional sales monitoring platform for tracking targets and full process visibility.",
    tags: [".NET", "Microservices"],
  },
];

const SKILLS = [
  {
    label: "Programming",
    items: [
      { t: "C# · .NET · Web API", m: "Primary" },
      { t: "TypeScript · React · Redux" },
      { t: "Java · Spring Boot" },
      { t: "OOP · REST · SOAP" },
    ],
  },
  {
    label: "Database",
    items: [
      { t: "MSSQL" },
      { t: "ClickHouse" },
      { t: "Oracle" },
      { t: "MongoDB" },
    ],
  },
  {
    label: "Tools & DevOps",
    items: [
      { t: "EF Core · Dapper" },
      { t: "Kubernetes · RabbitMQ" },
      { t: "SonarQube · BitBucket" },
      { t: "XUnit · Jest" },
    ],
  },
  {
    label: "Languages",
    items: [
      { t: "Turkish", m: "Native" },
      { t: "English", m: "B2" },
    ],
  },
];

const JOBS = [
  {
    org: "Turkish Airlines Technology",
    role: "Full-Stack Developer",
    when: "May 2024 — Present",
    desc: "Building enterprise-scale aviation finance systems. Owning end-to-end delivery for MARS and its child applications across maintenance billing, supplier negotiation, and catalog pricing flows.",
    current: true,
  },
  {
    org: "Efectura Software",
    role: "Backend Developer",
    when: "Jan 2023 — Apr 2024",
    desc: "Designed and shipped microservice backbones for banking, FMCG, and beverage clients — payment gateways, loyalty engines, and regional sales analytics.",
    current: false,
  },
];

const CONTACT = [
  { k: "email",    v: "oguzhanbulun24@gmail.com",        href: "mailto:oguzhanbulun24@gmail.com", canCopy: true  },
  { k: "phone",    v: "+90 546 796 04 36",               href: "tel:+905467960436",               canCopy: true  },
  { k: "location", v: "Istanbul, Türkiye",               href: undefined,                         canCopy: false },
  { k: "github",   v: "github.com/OguzhanBulun",         href: "https://github.com/OguzhanBulun", canCopy: false },
  { k: "linkedin", v: "linkedin.com/in/oğuzhan-bulun",   href: "https://linkedin.com/in/o%C4%9Fuzhan-bulun/", canCopy: false },
];

const TABS = ["About", "Projects", "Skills", "Contact"];

function Nav({ tab, setTab }: { tab: string; setTab: (t: string) => void }) {
  return (
    <div className="nav-wrap">
      <nav className="pill" role="tablist" aria-label="Sections">
        {TABS.map((t) => (
          <button
            key={t}
            role="tab"
            aria-selected={tab === t}
            className={tab === t ? "is-active" : ""}
            onClick={() => setTab(t)}
          >
            {t}
          </button>
        ))}
      </nav>
    </div>
  );
}

function About({ setTab }: { setTab: (t: string) => void }) {
  return (
    <div className="tab about">
      <div className="container">
        <div className="about-grid">
          <h1 className="hero-name">
            Oğuzhan<span className="star">*</span>
          </h1>
          <div className="about-side">
            <div className="about-meta">
              <div className="role">
                Full-Stack Software Developer
                <span className="sep">·</span>
                Istanbul, TR
              </div>
            </div>
            <p className="bio">
              <strong>3+ years</strong> building enterprise-grade applications at Turkish
              Airlines Technology and Efectura Software. Focus on{" "}
              <strong>.NET Core</strong>, <strong>React</strong>, and distributed systems —
              billing platforms, payment gateways, and multi-tenant portals.
            </p>
            <div className="cta-row">
              <button className="cta" onClick={() => setTab("Contact")}>
                Get in touch
                <span className="arrow">
                  <Icon name="arrow" size={12} />
                </span>
              </button>
              <button className="cta cta-ghost" onClick={() => setTab("Projects")}>
                See projects
                <span className="arrow">
                  <Icon name="arrow" size={12} />
                </span>
              </button>
            </div>
            <div className="meta-rail">
              <div className="item">
                <span className="k">Now</span>
                <span className="v">
                  THY Technology <em>↗</em>
                </span>
              </div>
              <div className="item">
                <span className="k">Stack</span>
                <span className="v">.NET · React · K8s</span>
              </div>
              <div className="item">
                <span className="k">Status</span>
                <span className="v">Open to talks</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Projects() {
  return (
    <div className="tab">
      <div className="container">
        <div className="section-head">
          <div className="section-title">
            <span className="eyebrow">Projects — 7 Delivered</span>
            <h2>
              Things I&apos;ve <em>shipped</em>.
            </h2>
          </div>
          <div className="section-meta">
            <span>2023 — 2026</span>
            <span className="dotline" />
            <span>Enterprise · FinTech · Aviation</span>
          </div>
        </div>
        <div className="projects-grid">
          {PROJECTS.map((p, i) => (
            <article className="pcard" key={p.name}>
              <span className="num">{String(i + 1).padStart(2, "0")}</span>
              <span className="org">{p.org}</span>
              <h3>{p.name}</h3>
              <div className="when">{p.when}</div>
              <p>{p.desc}</p>
              <div className="tags">
                {p.tags.map((t) => (
                  <span className="tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

function Skills() {
  return (
    <div className="tab">
      <div className="container">
        <div className="section-head">
          <div className="section-title">
            <span className="eyebrow">Skills &amp; Technologies</span>
            <h2>
              Built with — <em>day-to-day</em>.
            </h2>
          </div>
          <div className="section-meta">
            <span>Updated · May 2026</span>
          </div>
        </div>
        <div className="skills-grid">
          {SKILLS.map((c) => (
            <div className="scol" key={c.label}>
              <div className="label">{c.label}</div>
              <ul>
                {c.items.map((it) => (
                  <li key={it.t}>
                    <span className="dash">—</span>
                    <span>
                      {it.t}
                      {it.m && <span className="meta">· {it.m}</span>}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="experience">
          <h3>Experience</h3>
          <div className="timeline">
            {JOBS.map((j) => (
              <div className={"job " + (j.current ? "current" : "past")} key={j.org}>
                <div className="bullet" />
                <div className="body">
                  <div className="title">
                    <strong>{j.org}</strong>{" "}
                    <span className="role">— {j.role}</span>
                  </div>
                  <div className="desc">{j.desc}</div>
                </div>
                <div className="when">{j.when}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ContactRow({ item }: { item: typeof CONTACT[number] }) {
  const [copied, setCopied] = useState(false);

  const iconFor = (k: string) =>
    ({ email: "mail", phone: "phone", location: "pin", github: "code", linkedin: "link" }[k] ?? "link");

  const handleCopy = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard?.writeText(item.v);
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };

  return (
    <li>
      <span className="ic">
        <Icon name={iconFor(item.k)} size={16} />
      </span>
      {item.href ? (
        <a className="val" href={item.href} target="_blank" rel="noreferrer">
          {item.v}
        </a>
      ) : (
        <span className="val">{item.v}</span>
      )}
      {item.canCopy ? (
        <button className={"copy" + (copied ? " copied" : "")} onClick={handleCopy}>
          {copied ? "copied" : "copy"}
        </button>
      ) : item.href ? (
        <a className="copy" href={item.href} target="_blank" rel="noreferrer">
          open
        </a>
      ) : (
        <span />
      )}
    </li>
  );
}

function Contact() {
  return (
    <div className="tab">
      <div className="container">
        <div className="contact">
          <div className="contact-head">
            <span className="eyebrow" style={{ marginBottom: 20, display: "inline-block" }}>
              Contact — Let&apos;s talk
            </span>
            <h2>
              Let&apos;s build <em>something.</em>
            </h2>
            <p className="lede">
              Open to occasional well-scoped freelance build. Replies within ~24 hours.
            </p>
          </div>
          <div className="contact-side">
            <div className="contact-card">
              <div className="head">
                <span className="label">Reach out</span>
                <span className="status">
                  <span className="d" /> available
                </span>
              </div>
              <ul className="contact-list">
                {CONTACT.map((c) => (
                  <ContactRow item={c} key={c.k} />
                ))}
              </ul>
            </div>
            <div className="availability">
              <span className="ic">
                <Icon name="spark" size={16} />
              </span>
              <div>
                <div className="t">Currently at Turkish Airlines Technology</div>
                <div className="s">
                  Open to senior IC roles, contract engagements, and async-friendly distributed
                  teams.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const PrismaHero = () => {
  const [tab, setTab] = useState("About");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const i = TABS.indexOf(tab);
      if (e.key === "ArrowRight") setTab(TABS[(i + 1) % TABS.length]);
      if (e.key === "ArrowLeft")  setTab(TABS[(i - 1 + TABS.length) % TABS.length]);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [tab]);

  return (
    <>
      <video
        autoPlay
        loop
        muted
        playsInline
        className="bg-video"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_170732_8a9ccda6-5cff-4628-b164-059c500a2b41.mp4"
      />

      <div className="bg-overlay" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />

      <div className="stage">
        <Nav tab={tab} setTab={setTab} />
        <div key={tab} style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          {tab === "About"    && <About setTab={setTab} />}
          {tab === "Projects" && <Projects />}
          {tab === "Skills"   && <Skills />}
          {tab === "Contact"  && <Contact />}
        </div>
      </div>

      <div className="corner" aria-hidden="true">
        <span className="dot" />
        <span>N · 41.0082° · Istanbul</span>
      </div>
      <div className="corner-right" aria-hidden="true">© 2026 — Oğuzhan Bulun</div>
    </>
  );
};

export { PrismaHero };
