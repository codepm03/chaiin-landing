// Chaiin — AI agents for Indian knowledge workers
const { useState, useEffect, useRef } = React;

// ─── Icons ───────────────────────────────────────────────────────────
const Icon = {
  Logo: ({ size = 22, color = "currentColor" }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M4 6 L12 2 L20 6 L20 14 L12 18 L4 14 Z" stroke={color} strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M4 6 L12 10 L20 6" stroke={color} strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M12 10 L12 18" stroke={color} strokeWidth="1.5"/>
    </svg>
  ),
  Arrow: ({ size = 14 }) => (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Check: ({ size = 14 }) => (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      <path d="M3 8.5l3 3 7-7" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  X: ({ size = 14 }) => (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  Plus: ({ size = 14 }) => (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  Sparkle: ({ size = 14 }) => (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      <path d="M8 1.5l1.6 4.4L14 7.5l-4.4 1.6L8 13.5l-1.6-4.4L2 7.5l4.4-1.6L8 1.5z" fill="currentColor"/>
    </svg>
  ),
  Live: () => (
    <span style={{ display: "inline-block", width: 6, height: 6, borderRadius: "50%", background: "#10b981", boxShadow: "0 0 0 3px rgba(16,185,129,0.18)" }}/>
  ),
  // Department glyphs — simple, premium
  Finance: ({ size = 18 }) => (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none">
      <path d="M4 4h12M5 4v3a3 3 0 003 3h2M15 4l-7 12M11 10h4M13 10v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  Hr: ({ size = 18 }) => (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none">
      <circle cx="10" cy="7" r="3" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M3.5 17c.7-3 3.4-5 6.5-5s5.8 2 6.5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  Sales: ({ size = 18 }) => (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none">
      <path d="M3 16l5-5 3 3 6-7M13 7h4v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Marketing: ({ size = 18 }) => (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none">
      <path d="M4 12l11-6v10L4 10v2zM4 12v3a1 1 0 001 1h2v-3" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
    </svg>
  ),
  Ops: ({ size = 18 }) => (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none">
      <circle cx="10" cy="10" r="3" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M10 2v2.5M10 15.5V18M2 10h2.5M15.5 10H18M4.3 4.3l1.8 1.8M13.9 13.9l1.8 1.8M4.3 15.7l1.8-1.8M13.9 6.1l1.8-1.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  Legal: ({ size = 18 }) => (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none">
      <path d="M10 3v14M5 17h10M5 7h10M3 10l2-3 2 3M5 10a2 2 0 002-2M5 10a2 2 0 01-2-2M13 10l2-3 2 3M15 10a2 2 0 002-2M15 10a2 2 0 01-2-2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  Doc: ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      <path d="M4 2h6l3 3v9H4V2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M10 2v3h3M6 8h4M6 11h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  Mail: ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      <rect x="2" y="4" width="12" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M2.5 5l5.5 4 5.5-4" stroke="currentColor" strokeWidth="1.5"/>
    </svg>
  ),
  Sheet: ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none">
      <rect x="2" y="3" width="12" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M2 7h12M2 10h12M6 7v6M10 7v6" stroke="currentColor" strokeWidth="1.5"/>
    </svg>
  ),
};

// ─── Helpers ──────────────────────────────────────────────────────────
function hexToRgba(hex, a) {
  const h = hex.replace("#", "");
  const v = h.length === 3 ? h.split("").map(c => c + c).join("") : h;
  const n = parseInt(v, 16);
  return `rgba(${(n>>16)&255}, ${(n>>8)&255}, ${n&255}, ${a})`;
}

const navLinkStyle = { color: "#a1a1aa", textDecoration: "none", transition: "color .15s" };
const dotStyle = (c) => ({ width: 11, height: 11, borderRadius: "50%", background: c });

// ─── Agent definitions (single source of truth) ──────────────────────
const AGENTS = [
  {
    key: "finance", name: "Finance", iconKey: "Finance", subdomain: "finance.chaiin.in",
    title: "Finance Agent", color: "#a78bfa",
    tagline: "Closes the books while you finish your morning emails.",
    blurb: "Reconciles your bank statements, drafts GST returns, prepares MIS reports, and chases pending invoices in the language your CA expects.",
    skills: ["Monthly MIS in your format", "GSTR-1 / 3B prep", "Bank reconciliation", "Vendor payment runs", "AR/AP follow-ups"],
    sample: "Pull August Razorpay payouts, match to Tally, and send a clean GST-1 draft to Anand bhai.",
  },
  {
    key: "hr", name: "HR & Talent", iconKey: "Hr", subdomain: "hr.chaiin.in",
    title: "HR Agent", color: "#22d3ee",
    tagline: "Hiring, payroll, and policy questions — handled.",
    blurb: "Drafts JDs, screens applicants, schedules interviews on IST, runs payroll variance checks, and answers leave-policy questions before HR Slack does.",
    skills: ["JD drafts in your tone", "Resume shortlisting", "Interview scheduling", "Payroll variance check", "Policy Q&A in 7 languages"],
    sample: "Shortlist 8 strong PMs from this Naukri export, schedule 30-min screens next Tue/Wed.",
  },
  {
    key: "sales", name: "Sales", iconKey: "Sales", subdomain: "sales.chaiin.in",
    title: "Sales Agent", color: "#34d399",
    tagline: "Researches your next ten meetings.",
    blurb: "Pulls company filings from MCA, summarises the buying committee on LinkedIn, drafts a personalised first email, and updates your CRM after every call.",
    skills: ["Account research from MCA & LinkedIn", "Meeting prep briefs", "Personalised outreach drafts", "Call notes & next steps", "Pipeline hygiene"],
    sample: "Prep me for tomorrow's call with the CFO at Saanchi Foods — last 3 filings, news, and a warm opener.",
  },
  {
    key: "marketing", name: "Marketing", iconKey: "Marketing", subdomain: "marketing.chaiin.in",
    title: "Marketing Agent", color: "#f59e0b",
    tagline: "From brief to deck to LinkedIn post.",
    blurb: "Writes campaign briefs in your brand voice, drafts decks, builds landing copy, and turns one launch note into a week of social — Hindi or English.",
    skills: ["Campaign briefs", "Pitch decks & one-pagers", "Hinglish social drafts", "Performance creative copy", "Newsletter writing"],
    sample: "Turn this product update into a launch deck, a LinkedIn carousel, and a WhatsApp broadcast.",
  },
  {
    key: "ops", name: "Operations", iconKey: "Ops", subdomain: "ops.chaiin.in",
    title: "Operations Agent", color: "#f472b6",
    tagline: "The ops manager you wish you had hired.",
    blurb: "Tracks orders, follows up with vendors, builds dashboards from your sheets, and flags anything that looks off before it becomes an escalation.",
    skills: ["Daily ops dashboards", "Vendor follow-ups", "SLA monitoring", "PO & GRN matching", "Anomaly alerts"],
    sample: "Daily dashboard: yesterday's RTOs, top 5 SLA breaches, and pending payments above ₹2L.",
  },
  {
    key: "legal", name: "Legal", iconKey: "Legal", subdomain: "legal.chaiin.in",
    title: "Legal Agent", color: "#94a3b8",
    tagline: "First-pass review for every contract that crosses your desk.",
    blurb: "Reads NDAs, MSAs, and SoWs against your standard playbook. Flags risky clauses, suggests redlines, and generates a clean comment-ready PDF.",
    skills: ["Contract first-pass review", "NDA & MSA redlining", "Clause-by-clause risk score", "Standard playbook checks", "Memo drafting"],
    sample: "Review this MSA from a US client and flag anything that breaks our IP or arbitration clauses.",
  },
];

// ─── Nav ──────────────────────────────────────────────────────────────
function Nav({ accent }) {
  return (
    <nav style={{
      position: "sticky", top: 0, zIndex: 50,
      backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)",
      background: "rgba(10,10,11,0.6)",
      borderBottom: "1px solid rgba(255,255,255,0.06)",
    }}>
      <div style={{
        maxWidth: 1280, margin: "0 auto",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "16px 32px", height: 64,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 40 }}>
          <a href="#" style={{ display: "flex", alignItems: "center", gap: 9, color: "#fafafa", textDecoration: "none", fontWeight: 600, fontSize: 16, letterSpacing: "-0.01em" }}>
            <span style={{ color: accent }}><Icon.Logo size={22} color={accent}/></span>
            Chaiin
          </a>
          <div style={{ display: "flex", alignItems: "center", gap: 28, fontSize: 13.5, color: "#a1a1aa" }}>
            <a href="#agents" style={navLinkStyle}>Agents</a>
            <a href="#how" style={navLinkStyle}>How it works</a>
            <a href="#pricing" style={navLinkStyle}>Pricing</a>
            <a href="#" style={navLinkStyle}>Customers</a>
            <a href="#" style={navLinkStyle}>Changelog</a>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <a href="#" style={{ ...navLinkStyle, fontSize: 13.5 }}>Sign in</a>
          <a href="#" style={{
            background: "#fafafa", color: "#0a0a0b", padding: "8px 14px", borderRadius: 8,
            fontSize: 13.5, fontWeight: 500, textDecoration: "none",
            display: "inline-flex", alignItems: "center", gap: 6,
          }}>Get started <Icon.Arrow size={12}/></a>
        </div>
      </div>
    </nav>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────
function Hero({ accent, accent2 }) {
  return (
    <section style={{ position: "relative", overflow: "hidden", paddingTop: 80, paddingBottom: 40 }}>
      <div style={{
        position: "absolute", top: -200, left: "50%", transform: "translateX(-50%)",
        width: 900, height: 600, borderRadius: "50%",
        background: `radial-gradient(closest-side, ${hexToRgba(accent, 0.18)}, transparent 70%)`,
        filter: "blur(40px)", pointerEvents: "none",
      }}/>
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
        backgroundSize: "44px 44px",
        maskImage: "radial-gradient(ellipse at center top, black 30%, transparent 75%)",
        WebkitMaskImage: "radial-gradient(ellipse at center top, black 30%, transparent 75%)",
        pointerEvents: "none",
      }}/>

      <div style={{ position: "relative", maxWidth: 1280, margin: "0 auto", padding: "0 32px", textAlign: "center" }}>
        <a href="#" style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: 999, padding: "5px 6px 5px 14px",
          fontSize: 12.5, color: "#d4d4d8", textDecoration: "none",
          marginBottom: 32,
        }}>
          <span style={{ color: accent, display: "inline-flex", alignItems: "center", gap: 6 }}>
            <Icon.Sparkle size={12}/> New
          </span>
          <span style={{ color: "rgba(255,255,255,0.15)" }}>•</span>
          <span>Chaiin 1.0 is live — meet the six agents</span>
          <span style={{
            display: "inline-flex", alignItems: "center", gap: 4,
            background: "rgba(255,255,255,0.06)", borderRadius: 999,
            padding: "3px 8px 3px 10px", marginLeft: 4, color: "#d4d4d8",
          }}>Read more <Icon.Arrow size={11}/></span>
        </a>

        <h1 style={{
          fontSize: 72, fontWeight: 500, lineHeight: 1.05, letterSpacing: "-0.035em",
          margin: 0, color: "#fafafa",
        }}>
          A teammate for every<br/>
          desk in your office.
        </h1>
        <p style={{
          maxWidth: 660, margin: "24px auto 0", fontSize: 18, lineHeight: 1.55,
          color: "#a1a1aa", letterSpacing: "-0.005em",
        }}>
          Six AI agents — one each for Finance, HR, Sales, Marketing, Operations, and
          Legal — that plug into the tools your team already uses and handle the
          everyday work. Built for India, in plain English and Hindi.
        </p>

        <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 36 }}>
          <a href="#" style={{
            background: "#fafafa", color: "#0a0a0b", padding: "12px 18px", borderRadius: 9,
            fontSize: 14.5, fontWeight: 500, textDecoration: "none",
            display: "inline-flex", alignItems: "center", gap: 7,
          }}>Start free trial <Icon.Arrow/></a>
          <a href="#agents" style={{
            background: "rgba(255,255,255,0.04)", color: "#fafafa",
            border: "1px solid rgba(255,255,255,0.1)",
            padding: "12px 18px", borderRadius: 9,
            fontSize: 14.5, fontWeight: 500, textDecoration: "none",
            display: "inline-flex", alignItems: "center", gap: 7,
          }}>Meet the agents</a>
        </div>

        <div style={{ marginTop: 16, fontSize: 12.5, color: "#71717a", display: "flex", justifyContent: "center", gap: 16, flexWrap: "wrap" }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><Icon.Check/> 14-day free trial</span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><Icon.Check/> Hosted in Mumbai</span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><Icon.Check/> Setup in minutes</span>
        </div>

        <div style={{ marginTop: 64, position: "relative" }}>
          <DeskMock accent={accent} accent2={accent2}/>
        </div>
      </div>
    </section>
  );
}

// ─── Hero mock: a knowledge-worker conversation with the Finance agent
function DeskMock({ accent, accent2 }) {
  return (
    <div style={{
      maxWidth: 1080, margin: "0 auto", position: "relative",
      borderRadius: 16, overflow: "hidden",
      background: "linear-gradient(180deg, #0e0e11, #0a0a0b)",
      border: "1px solid rgba(255,255,255,0.08)",
      boxShadow: `0 60px 120px -30px ${hexToRgba(accent, 0.25)}, 0 30px 80px -20px rgba(0,0,0,0.6)`,
    }}>
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "12px 16px", borderBottom: "1px solid rgba(255,255,255,0.06)",
        background: "rgba(255,255,255,0.02)",
      }}>
        <div style={{ display: "flex", gap: 7 }}>
          <span style={dotStyle("#ff5f57")}/>
          <span style={dotStyle("#febc2e")}/>
          <span style={dotStyle("#28c840")}/>
        </div>
        <div style={{ fontSize: 12, color: "#71717a", fontFamily: "var(--font-mono)" }}>
          finance.chaiin.in
        </div>
        <div style={{ width: 40 }}/>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "240px 1fr", minHeight: 480, textAlign: "left" }}>
        {/* Sidebar — list of agents */}
        <div style={{ borderRight: "1px solid rgba(255,255,255,0.06)", padding: 14, background: "rgba(255,255,255,0.015)" }}>
          <div style={{ fontSize: 10.5, color: "#71717a", letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 500, padding: "4px 10px", marginBottom: 6 }}>Your agents</div>
          {AGENTS.map((a, i) => {
            const active = i === 0;
            const Glyph = Icon[a.iconKey];
            return (
              <div key={a.key} style={{
                display: "flex", alignItems: "center", gap: 10,
                padding: "9px 10px", borderRadius: 8, marginBottom: 2,
                background: active ? "rgba(255,255,255,0.05)" : "transparent",
                color: active ? "#fafafa" : "#a1a1aa",
              }}>
                <span style={{
                  width: 26, height: 26, borderRadius: 7,
                  background: hexToRgba(a.color, 0.14),
                  border: `1px solid ${hexToRgba(a.color, 0.3)}`,
                  color: a.color,
                  display: "inline-flex", alignItems: "center", justifyContent: "center",
                }}>
                  {Glyph && <Glyph size={14}/>}
                </span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{a.name}</div>
                  <div style={{ fontSize: 11, color: "#71717a", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{a.subdomain}</div>
                </div>
                {active && <Icon.Live/>}
              </div>
            );
          })}
        </div>

        {/* Chat */}
        <div style={{ padding: 22, display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{
                width: 30, height: 30, borderRadius: 8,
                background: `linear-gradient(135deg, ${accent}, ${accent2})`,
                display: "inline-flex", alignItems: "center", justifyContent: "center",
                color: "#0a0a0b",
              }}><Icon.Finance size={15}/></span>
              <div>
                <div style={{ fontSize: 14, fontWeight: 500, color: "#fafafa" }}>Finance Agent</div>
                <div style={{ fontSize: 12, color: "#71717a", fontFamily: "var(--font-mono)" }}>connected to Tally · Razorpay · Gmail</div>
              </div>
            </div>
            <span style={{
              display: "inline-flex", alignItems: "center", gap: 6,
              border: "1px solid rgba(16,185,129,0.25)", background: "rgba(16,185,129,0.08)",
              color: "#34d399", fontSize: 11.5, padding: "3px 9px", borderRadius: 999,
            }}><Icon.Live/> Live</span>
          </div>

          {/* Message — user */}
          <ChatBubble who="Priya · Finance Lead" right>
            Pull August Razorpay payouts, match to Tally, and send a clean GSTR-1 draft to Anand bhai by tomorrow morning.
          </ChatBubble>

          {/* Agent reply with attached output */}
          <ChatBubble who="Finance Agent" accent={accent}>
            <div style={{ marginBottom: 10 }}>
              Done. Reconciled <b style={{ color: "#fafafa" }}>1,284 payouts</b> against Tally for August — three small mismatches flagged below. GSTR-1 draft is ready and queued to send 9am tomorrow.
            </div>

            {/* Attached cards */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginTop: 4 }}>
              <AttachCard accent={accent} icon={<Icon.Sheet/>} title="Aug Reconciliation.xlsx" meta="1,284 entries · 3 flagged"/>
              <AttachCard accent={accent} icon={<Icon.Doc/>} title="GSTR-1 Draft · Aug 2026" meta="₹ 4.82 Cr · 142 invoices"/>
              <AttachCard accent={accent} icon={<Icon.Mail/>} title="Email to Anand Sharma" meta="Scheduled · 09:00 IST"/>
            </div>

            <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
              <PillBtn primary accent={accent}>Approve & send</PillBtn>
              <PillBtn>See the 3 flagged entries</PillBtn>
            </div>
          </ChatBubble>

          {/* Prompt input */}
          <div style={{
            marginTop: "auto",
            background: "linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.02))",
            border: `1px solid ${hexToRgba(accent, 0.35)}`,
            borderRadius: 12, padding: "12px 14px",
            display: "flex", alignItems: "center", gap: 10,
            boxShadow: `0 0 0 4px ${hexToRgba(accent, 0.08)}`,
          }}>
            <span style={{ color: accent }}><Icon.Sparkle size={15}/></span>
            <span style={{ fontSize: 13.5, color: "#71717a", flex: 1 }}>
              Ask anything — &ldquo;file September TDS&rdquo;, &ldquo;chase pending POs from Boat order #4421&rdquo;…
            </span>
            <kbd style={{
              fontSize: 11, fontFamily: "var(--font-mono)", color: "#a1a1aa",
              background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)",
              padding: "2px 7px", borderRadius: 5,
            }}>↵</kbd>
          </div>
        </div>
      </div>
    </div>
  );
}

function ChatBubble({ who, children, right, accent }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 5, alignItems: right ? "flex-end" : "flex-start" }}>
      <div style={{ fontSize: 11, color: "#71717a", letterSpacing: "0.02em", padding: "0 4px" }}>{who}</div>
      <div style={{
        maxWidth: right ? "78%" : "88%",
        background: right ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.025)",
        border: right ? "1px solid rgba(255,255,255,0.08)" : `1px solid ${hexToRgba(accent || "#fff", 0.18)}`,
        color: "#e4e4e7",
        padding: "12px 14px", borderRadius: 12,
        fontSize: 13.5, lineHeight: 1.55,
        borderTopRightRadius: right ? 4 : 12,
        borderTopLeftRadius: right ? 12 : 4,
      }}>{children}</div>
    </div>
  );
}

function AttachCard({ accent, icon, title, meta }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 10,
      padding: "10px 12px",
      background: "rgba(255,255,255,0.03)",
      border: "1px solid rgba(255,255,255,0.07)",
      borderRadius: 9,
    }}>
      <span style={{
        width: 28, height: 28, borderRadius: 7,
        background: hexToRgba(accent, 0.14),
        color: accent,
        display: "inline-flex", alignItems: "center", justifyContent: "center",
      }}>{icon}</span>
      <div style={{ minWidth: 0 }}>
        <div style={{ fontSize: 12.5, color: "#fafafa", fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{title}</div>
        <div style={{ fontSize: 11, color: "#71717a", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{meta}</div>
      </div>
    </div>
  );
}

function PillBtn({ children, primary, accent }) {
  return (
    <span style={{
      fontSize: 12, fontWeight: 500,
      padding: "6px 11px", borderRadius: 7,
      background: primary ? "#fafafa" : "rgba(255,255,255,0.04)",
      color: primary ? "#0a0a0b" : "#d4d4d8",
      border: primary ? "0" : "1px solid rgba(255,255,255,0.1)",
      cursor: "default",
      whiteSpace: "nowrap",
    }}>{children}</span>
  );
}

// ─── Agent grid (subdomains) ─────────────────────────────────────────
function AgentGrid({ accent, selected, onSelect }) {
  return (
    <section id="agents" style={{ padding: "120px 32px", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ maxWidth: 720, marginBottom: 56 }}>
          <div style={{ fontSize: 13, color: accent, fontWeight: 500, marginBottom: 12 }}>Agents</div>
          <h2 style={{ fontSize: 48, fontWeight: 500, color: "#fafafa", letterSpacing: "-0.025em", lineHeight: 1.1, margin: 0 }}>
            One agent per function.<br/>One subdomain per agent.
          </h2>
          <p style={{ fontSize: 17, color: "#a1a1aa", marginTop: 16, lineHeight: 1.55 }}>
            Your finance team logs into <span style={{ color: "#fafafa", fontFamily: "var(--font-mono)" }}>finance.chaiin.in</span>.
            Sales lives at <span style={{ color: "#fafafa", fontFamily: "var(--font-mono)" }}>sales.chaiin.in</span>.
            Each agent only sees the tools and data it needs — clean lines, no overlap.
          </p>
        </div>

        <div style={{
          display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 1,
          background: "rgba(255,255,255,0.06)",
          border: "1px solid rgba(255,255,255,0.06)", borderRadius: 14, overflow: "hidden",
        }}>
          {AGENTS.map((a) => {
            const Glyph = Icon[a.iconKey];
            const active = selected === a.key;
            return (
              <button key={a.key} onClick={() => onSelect(a.key)} style={{
                appearance: "none", border: 0, background: active ? hexToRgba(a.color, 0.05) : "#0a0a0b",
                cursor: "pointer", textAlign: "left",
                padding: 28, display: "flex", flexDirection: "column", gap: 14, minHeight: 230,
                transition: "background .15s",
                position: "relative",
              }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{
                    width: 38, height: 38, borderRadius: 9,
                    background: hexToRgba(a.color, 0.14),
                    color: a.color,
                    border: `1px solid ${hexToRgba(a.color, 0.28)}`,
                    display: "inline-flex", alignItems: "center", justifyContent: "center",
                  }}>{Glyph && <Glyph size={18}/>}</span>
                  <span style={{
                    fontSize: 11, color: a.color,
                    fontFamily: "var(--font-mono)",
                    background: hexToRgba(a.color, 0.08),
                    border: `1px solid ${hexToRgba(a.color, 0.2)}`,
                    padding: "3px 8px", borderRadius: 999,
                  }}>{a.subdomain}</span>
                </div>
                <div style={{ fontSize: 18, fontWeight: 500, color: "#fafafa", letterSpacing: "-0.005em" }}>{a.title}</div>
                <div style={{ fontSize: 13.5, color: "#a1a1aa", lineHeight: 1.55 }}>{a.tagline}</div>
                <div style={{ marginTop: "auto", display: "flex", alignItems: "center", gap: 6, fontSize: 12.5, color: a.color, fontWeight: 500 }}>
                  {active ? "Selected — see details below" : "Select to preview"} <Icon.Arrow size={11}/>
                </div>
              </button>
            );
          })}
        </div>

        <AgentDetail accent={accent} agent={AGENTS.find(a => a.key === selected) || AGENTS[0]}/>
      </div>
    </section>
  );
}

function AgentDetail({ accent, agent }) {
  return (
    <div style={{
      marginTop: 24,
      border: `1px solid ${hexToRgba(agent.color, 0.3)}`,
      background: `linear-gradient(180deg, ${hexToRgba(agent.color, 0.06)}, rgba(10,10,11,1))`,
      borderRadius: 14,
      padding: 28,
      display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 40,
    }}>
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
          <span style={{
            fontSize: 11, color: agent.color, fontFamily: "var(--font-mono)",
            background: hexToRgba(agent.color, 0.1), border: `1px solid ${hexToRgba(agent.color, 0.25)}`,
            padding: "3px 9px", borderRadius: 999,
          }}>{agent.subdomain}</span>
          <span style={{ fontSize: 11, color: "#71717a" }}>own SSO · own permissions · own audit log</span>
        </div>
        <h3 style={{ fontSize: 28, fontWeight: 500, color: "#fafafa", letterSpacing: "-0.02em", margin: 0 }}>{agent.title}</h3>
        <p style={{ fontSize: 15, color: "#a1a1aa", marginTop: 12, lineHeight: 1.6 }}>{agent.blurb}</p>
        <div style={{ marginTop: 20, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
          {agent.skills.map((s) => (
            <div key={s} style={{ display: "flex", alignItems: "flex-start", gap: 8, fontSize: 13, color: "#d4d4d8" }}>
              <span style={{ color: agent.color, marginTop: 2 }}><Icon.Check/></span>
              {s}
            </div>
          ))}
        </div>
      </div>
      <div style={{
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: 12, padding: 18,
        display: "flex", flexDirection: "column", gap: 10,
      }}>
        <div style={{ fontSize: 10.5, color: "#71717a", letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 500 }}>Try asking</div>
        <div style={{
          fontSize: 14, color: "#e4e4e7",
          fontStyle: "italic", lineHeight: 1.55,
        }}>&ldquo;{agent.sample}&rdquo;</div>
        <div style={{ marginTop: "auto", paddingTop: 12, display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          <span style={{ fontSize: 12, color: "#71717a" }}>Replies in seconds. Done in minutes.</span>
          <a href="#" style={{ fontSize: 12.5, color: agent.color, textDecoration: "none", fontWeight: 500 }}>Open {agent.subdomain} →</a>
        </div>
      </div>
    </div>
  );
}

// ─── How it works ─────────────────────────────────────────────────────
function HowItWorks({ accent }) {
  const steps = [
    {
      n: "01", title: "Pick your agents",
      body: "Sign up, choose the agents you want — start with one or roll out all six. Each one comes ready to use, no setup project required.",
    },
    {
      n: "02", title: "Connect your tools",
      body: "Click to connect Tally, Zoho, Razorpay, Google Workspace, Slack, WhatsApp, or your CRM. Your agent learns your formats and your tone in the first session.",
    },
    {
      n: "03", title: "Your team starts asking",
      body: "Anyone in the office can ask, in plain English or Hindi. No prompts to memorise. Each agent stays inside its lane — finance can&rsquo;t see HR data, sales can&rsquo;t see legal contracts.",
    },
    {
      n: "04", title: "It gets sharper every week",
      body: "Your agents learn from corrections, save your team&rsquo;s preferences, and improve as you use them. Support is one message away in your in-app inbox.",
    },
  ];
  return (
    <section id="how" style={{ padding: "120px 32px", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
      <div style={{ maxWidth: 1180, margin: "0 auto" }}>
        <div style={{ textAlign: "center", maxWidth: 720, margin: "0 auto 56px" }}>
          <div style={{ fontSize: 13, color: accent, fontWeight: 500, marginBottom: 12 }}>How it works</div>
          <h2 style={{ fontSize: 48, fontWeight: 500, color: "#fafafa", letterSpacing: "-0.025em", lineHeight: 1.1, margin: 0 }}>
            From sign-up to&nbsp;<br/>your team using it — same afternoon.
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
          {steps.map((s) => (
            <div key={s.n} style={{
              background: "#0a0a0b",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 14, padding: 24,
              display: "flex", flexDirection: "column", gap: 14,
            }}>
              <div style={{ fontSize: 12, color: accent, fontFamily: "var(--font-mono)", fontWeight: 500 }}>{s.n}</div>
              <div style={{ fontSize: 17, fontWeight: 500, color: "#fafafa", letterSpacing: "-0.005em" }}>{s.title}</div>
              <div style={{ fontSize: 13.5, color: "#a1a1aa", lineHeight: 1.6 }}>{s.body}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Pricing ──────────────────────────────────────────────────────────
function Pricing({ accent }) {
  const [annual, setAnnual] = useState(true);
  const tiers = [
    {
      name: "Starter",
      price: annual ? "₹ 4,999" : "₹ 5,999",
      sub: "/ user / month, billed annually",
      desc: "For small teams getting their first agent into the workflow.",
      cta: "Start free trial",
      ctaPrimary: false,
      features: [
        "Up to 10 users",
        "Pick any 1 agent",
        "Standard integrations (Tally, Razorpay, Google Workspace)",
        "In-app support",
        "Hosted in Mumbai",
      ],
    },
    {
      name: "Office",
      price: annual ? "₹ 9,999" : "₹ 11,999",
      sub: "/ user / month, billed annually",
      desc: "All six agents for the whole office. Most teams start here.",
      cta: "Start free trial",
      ctaPrimary: true,
      features: [
        "Unlimited users",
        "All six agents — Finance, HR, Sales, Marketing, Ops, Legal",
        "Connect any tool you use",
        "Per-team SSO & audit logs",
        "Brand voice & policy training",
        "Priority support",
      ],
    },
    {
      name: "Enterprise",
      price: "Custom",
      sub: "talk to us",
      desc: "For larger companies with specific data, security, or workflow needs.",
      cta: "Contact sales",
      ctaPrimary: false,
      features: [
        "Unlimited users",
        "Custom agents for your domain",
        "Self-hosted in your environment",
        "Dedicated success manager",
        "Quarterly business reviews",
        "99.9% uptime SLA",
      ],
    },
  ];
  return (
    <section id="pricing" style={{ padding: "120px 32px", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
      <div style={{ maxWidth: 1180, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <div style={{ fontSize: 13, color: accent, fontWeight: 500, marginBottom: 12 }}>Pricing</div>
          <h2 style={{ fontSize: 48, fontWeight: 500, color: "#fafafa", letterSpacing: "-0.025em", lineHeight: 1.1, margin: 0 }}>
            Pay per seat. In rupees.
          </h2>
          <p style={{ fontSize: 17, color: "#a1a1aa", marginTop: 16, maxWidth: 620, margin: "16px auto 0" }}>
            Start with a 14-day free trial — no card needed. Every plan includes all
            integrations, in-app support, and a GST invoice on every payment.
          </p>

          <div style={{
            display: "inline-flex", marginTop: 28, padding: 4,
            background: "rgba(255,255,255,0.04)", borderRadius: 999,
            border: "1px solid rgba(255,255,255,0.06)",
          }}>
            {[{ k: true, l: "Annual · save ~17%" }, { k: false, l: "Monthly" }].map((o) => (
              <button key={o.l} onClick={() => setAnnual(o.k)} style={{
                padding: "7px 16px", borderRadius: 999, border: 0, cursor: "pointer",
                background: annual === o.k ? "#fafafa" : "transparent",
                color: annual === o.k ? "#0a0a0b" : "#a1a1aa",
                fontSize: 13, fontWeight: 500,
              }}>{o.l}</button>
            ))}
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
          {tiers.map((t, i) => {
            const featured = i === 1;
            return (
              <div key={t.name} style={{
                position: "relative",
                background: featured ? `linear-gradient(180deg, ${hexToRgba(accent, 0.06)}, rgba(10,10,11,1))` : "#0a0a0b",
                border: featured ? `1px solid ${hexToRgba(accent, 0.4)}` : "1px solid rgba(255,255,255,0.08)",
                borderRadius: 14, padding: 28,
                display: "flex", flexDirection: "column", gap: 18,
              }}>
                {featured && (
                  <div style={{
                    position: "absolute", top: -1, right: 16,
                    background: accent, color: "#0a0a0b",
                    fontSize: 10.5, fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase",
                    padding: "4px 9px", borderRadius: "0 0 6px 6px",
                  }}>Most&nbsp;teams</div>
                )}
                <div>
                  <div style={{ fontSize: 16, fontWeight: 500, color: "#fafafa" }}>{t.name}</div>
                  <div style={{ fontSize: 13, color: "#a1a1aa", marginTop: 6, minHeight: 40, lineHeight: 1.5 }}>{t.desc}</div>
                </div>
                <div>
                  <div style={{ fontSize: 36, fontWeight: 500, color: "#fafafa", letterSpacing: "-0.03em", fontFeatureSettings: "'tnum'", lineHeight: 1.1 }}>{t.price}</div>
                  <div style={{ fontSize: 13, color: "#71717a", marginTop: 4 }}>{t.sub}</div>
                </div>
                <a href="#" style={{
                  textAlign: "center", padding: "11px 16px", borderRadius: 9,
                  fontSize: 14, fontWeight: 500, textDecoration: "none",
                  background: t.ctaPrimary ? "#fafafa" : "rgba(255,255,255,0.04)",
                  color: t.ctaPrimary ? "#0a0a0b" : "#fafafa",
                  border: t.ctaPrimary ? "0" : "1px solid rgba(255,255,255,0.1)",
                }}>{t.cta}</a>
                <div style={{ height: 1, background: "rgba(255,255,255,0.06)" }}/>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {t.features.map((f) => (
                    <div key={f} style={{ display: "flex", alignItems: "flex-start", gap: 9, fontSize: 13.5, color: "#d4d4d8" }}>
                      <span style={{ color: accent, marginTop: 2, flexShrink: 0 }}><Icon.Check/></span>
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div style={{
          marginTop: 24, padding: "16px 22px",
          border: "1px solid rgba(255,255,255,0.08)", borderRadius: 12,
          background: "rgba(255,255,255,0.02)",
          display: "flex", justifyContent: "space-between", alignItems: "center",
          fontSize: 13.5, color: "#a1a1aa",
        }}>
          <span>
            <span style={{ color: "#fafafa", fontWeight: 500 }}>Your data stays in India. </span>
            Hosted in Mumbai by default, never used to train shared models, signed DPA on every plan.
          </span>
          <a href="#" style={{ color: accent, textDecoration: "none", fontWeight: 500 }}>How we handle your data →</a>
        </div>
      </div>
    </section>
  );
}

// ─── FAQ ──────────────────────────────────────────────────────────────
function FAQ({ accent }) {
  const items = [
    { q: "What does Chaiin actually do?", a: "Six AI teammates — one each for Finance, HR, Sales, Marketing, Operations, and Legal — that live at their own subdomains, plug into the tools you already use, and handle the everyday work that eats your team's afternoon." },
    { q: "Do my people need to know how to prompt AI?", a: "No. Each agent is shaped around the function it serves. Your finance lead asks the way she'd ask a junior analyst; your sales rep asks the way he'd brief his SDR. Plain English or Hindi — your team talks to it like a colleague." },
    { q: "Why one agent per subdomain?", a: "Cleaner permissions and clearer ownership. Finance lives at finance.chaiin.in with its own logins, audit log, and connected tools. The sales agent literally cannot read your payroll. It mirrors how your real teams already work." },
    { q: "Is our data safe?", a: "Your data is hosted in Mumbai and never leaves India unless you ask. We never use your data to train shared models, sign a DPA on every plan, and offer self-hosting on Enterprise if zero data must leave your environment." },
    { q: "How is this different from ChatGPT or Copilot?", a: "Those are general chatbots. Chaiin agents are pre-built for specific functions, connect to your Indian stack — Tally, Razorpay, Zoho, WhatsApp — out of the box, and ship work as Excel files, PDFs, and emails, not just messages in a window." },
    { q: "Can I start with just one agent?", a: "Yes. Starter lets you pick any single agent for a small team. When you're ready, upgrade to Office and the rest light up — same logins, same data, no migration." },
  ];
  const [open, setOpen] = useState(0);
  return (
    <section style={{ padding: "120px 32px", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
      <div style={{ maxWidth: 880, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <div style={{ fontSize: 13, color: accent, fontWeight: 500, marginBottom: 12 }}>FAQ</div>
          <h2 style={{ fontSize: 48, fontWeight: 500, color: "#fafafa", letterSpacing: "-0.025em", lineHeight: 1.1, margin: 0 }}>
            Frequently asked.
          </h2>
        </div>

        <div style={{ display: "flex", flexDirection: "column", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
          {items.map((it, i) => {
            const isOpen = open === i;
            return (
              <button key={i} onClick={() => setOpen(isOpen ? -1 : i)} style={{
                appearance: "none", border: 0, background: "transparent", cursor: "pointer",
                textAlign: "left", padding: "22px 0",
                borderBottom: "1px solid rgba(255,255,255,0.08)",
                display: "flex", flexDirection: "column", gap: 12, color: "#fafafa",
              }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
                  <span style={{ fontSize: 16, color: "#fafafa", fontWeight: 500 }}>{it.q}</span>
                  <span style={{
                    color: "#71717a", flexShrink: 0,
                    transform: isOpen ? "rotate(45deg)" : "rotate(0)",
                    transition: "transform .2s",
                  }}><Icon.Plus size={16}/></span>
                </div>
                <div style={{
                  fontSize: 14.5, color: "#a1a1aa", lineHeight: 1.6,
                  maxHeight: isOpen ? 240 : 0, overflow: "hidden",
                  transition: "max-height .25s ease",
                }}>{it.a}</div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── CTA ──────────────────────────────────────────────────────────────
function CTAFooter({ accent }) {
  return (
    <section style={{
      padding: "120px 32px", position: "relative", overflow: "hidden",
      borderTop: "1px solid rgba(255,255,255,0.05)",
    }}>
      <div style={{
        position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)",
        width: 1100, height: 600,
        background: `radial-gradient(closest-side, ${hexToRgba(accent, 0.18)}, transparent 70%)`,
        filter: "blur(20px)", pointerEvents: "none",
      }}/>
      <div style={{ position: "relative", maxWidth: 720, margin: "0 auto", textAlign: "center" }}>
        <h2 style={{ fontSize: 56, fontWeight: 500, color: "#fafafa", letterSpacing: "-0.03em", lineHeight: 1.05, margin: 0 }}>
          Hire your office,&nbsp;<br/>before lunch.
        </h2>
        <p style={{ fontSize: 17, color: "#a1a1aa", marginTop: 18, lineHeight: 1.55 }}>
          Sign up, connect your tools, and your team starts shipping work with the
          agents the same day. Free for 14 days, no card needed.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 32 }}>
          <a href="#" style={{
            background: "#fafafa", color: "#0a0a0b", padding: "13px 20px", borderRadius: 9,
            fontSize: 15, fontWeight: 500, textDecoration: "none",
            display: "inline-flex", alignItems: "center", gap: 7,
          }}>Start free trial <Icon.Arrow/></a>
          <a href="#" style={{
            background: "rgba(255,255,255,0.04)", color: "#fafafa",
            border: "1px solid rgba(255,255,255,0.1)",
            padding: "13px 20px", borderRadius: 9, fontSize: 15, fontWeight: 500, textDecoration: "none",
          }}>Watch 2-min demo</a>
        </div>
      </div>
    </section>
  );
}

function Footer({ accent }) {
  const cols = [
    { h: "Product", links: AGENTS.map(a => a.name) },
    { h: "Company", links: ["About", "Customers", "Careers", "Blog", "Contact"] },
    { h: "Resources", links: ["How it works", "Pricing", "Changelog", "Status", "Help"] },
    { h: "Legal", links: ["Terms", "Privacy", "DPA", "GST policy", "Acceptable use"] },
  ];
  return (
    <footer style={{ borderTop: "1px solid rgba(255,255,255,0.06)", padding: "64px 32px 40px" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", display: "grid", gridTemplateColumns: "1.4fr repeat(4, 1fr)", gap: 48 }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 9, color: "#fafafa", fontWeight: 600, fontSize: 16 }}>
            <span style={{ color: accent }}><Icon.Logo size={20} color={accent}/></span> Chaiin
          </div>
          <p style={{ fontSize: 13, color: "#71717a", marginTop: 14, lineHeight: 1.6, maxWidth: 280 }}>
            AI teammates for Indian offices. Hosted in Mumbai. Billed in rupees.
          </p>
        </div>
        {cols.map((c) => (
          <div key={c.h}>
            <div style={{ fontSize: 12, color: "#fafafa", fontWeight: 500, marginBottom: 14 }}>{c.h}</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {c.links.map((l) => (
                <a key={l} href="#" style={{ fontSize: 13, color: "#a1a1aa", textDecoration: "none" }}>{l}</a>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div style={{
        maxWidth: 1280, margin: "48px auto 0", paddingTop: 24,
        borderTop: "1px solid rgba(255,255,255,0.06)",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        fontSize: 12, color: "#71717a",
      }}>
        <span>© 2026 Chaiin Technologies Pvt Ltd · Bengaluru, India</span>
        <span style={{ display: "flex", gap: 18, alignItems: "center" }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#10b981" }}/>
            All agents online
          </span>
          <span>v1.0 · Mumbai region</span>
        </span>
      </div>
    </footer>
  );
}

Object.assign(window, {
  Icon, AGENTS, Nav, Hero, DeskMock, AgentGrid, AgentDetail,
  HowItWorks, Pricing, FAQ, CTAFooter, Footer, hexToRgba,
});
