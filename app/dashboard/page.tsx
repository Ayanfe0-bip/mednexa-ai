"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
Activity,
ArrowDownRight,
ArrowRight,
ArrowUpRight,
Bell,
BookOpen,
Brain,
CalendarDays,
ChevronDown,
ChevronRight,
CircleHelp,
ClipboardList,
Clock3,
Droplets,
FileHeart,
Heart,
HeartPulse,
LayoutDashboard,
Menu,
MessageCircle,
Microscope,
Pill,
Plus,
Search,
ShieldCheck,
Sparkles,
Stethoscope,
Thermometer,
UserRound,
Watch,
X,
Zap,
} from "lucide-react";

const navigation = [
{ label: "Overview", icon: LayoutDashboard },
{ label: "AI Health Assistant", icon: MessageCircle },
{ label: "Health Assessment", icon: ClipboardList },
{ label: "My Health Records", icon: FileHeart },
{ label: "Medical Library", icon: BookOpen },
{ label: "Pregnancy Care", icon: Heart },
{ label: "Nexa FingerScan", icon: FingerprintIcon },
];

function FingerprintIcon({ size = 20 }: { size?: number }) {
return <Activity size={size} />;
}

const healthTools = [
{
title: "AI Health Assistant",
description: "Ask questions and understand health information.",
icon: MessageCircle,
color: "mint",
label: "AI POWERED",
},
{
title: "Health Assessment",
description: "Explore symptoms and understand possible next steps.",
icon: ClipboardList,
color: "blue",
label: "ASSESSMENT",
},
{
title: "Pregnancy Care",
description: "Pregnancy education, tracking and guidance.",
icon: Heart,
color: "pink",
label: "MATERNAL CARE",
},
{
title: "Medical Library",
description: "Explore conditions, medicines and treatments.",
icon: BookOpen,
color: "purple",
label: "KNOWLEDGE",
},
{
title: "Nexa FingerScan",
description: "Explore experimental camera-based heart-rate monitoring.",
icon: Activity,
color: "orange",
label: "EXPERIMENTAL",
},
{
title: "My Health Records",
description: "Organize your medical information and reports.",
icon: FileHeart,
color: "cyan",
label: "PERSONAL HEALTH",
},
];

const quickMetrics = [
{
label: "Heart Rate",
value: "--",
unit: "BPM",
icon: HeartPulse,
color: "mint",
status: "No measurement yet",
},
{
label: "Blood Pressure",
value: "--/--",
unit: "mmHg",
icon: Activity,
color: "blue",
status: "No reading recorded",
},
{
label: "Blood Glucose",
value: "--",
unit: "mg/dL",
icon: Droplets,
color: "purple",
status: "No reading recorded",
},
{
label: "Temperature",
value: "--",
unit: "°C",
icon: Thermometer,
color: "orange",
status: "No reading recorded",
},
];

export default function Home() {
  const router = useRouter();
const [activeNav, setActiveNav] = useState("Overview");
const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
const [notificationsOpen, setNotificationsOpen] = useState(false);
const [searchQuery, setSearchQuery] = useState("");
const [assistantQuestion, setAssistantQuestion] = useState("");
const [welcomeDismissed, setWelcomeDismissed] = useState(false);

const openSection = (label: string) => {
  setMobileMenuOpen(false);

  const routes: Record<string, string> = {
    "Overview": "/dashboard",
    "AI Health Assistant": "/assistant",
    "Medical Library": "/medical-library",
  };

  const route = routes[label];

  if (route) {
    router.push(route);
    return;
  }

  setActiveNav(label);

  alert(
    `${label} is currently under development. We will activate this feature in the next implementation stage.`
  );
};
const submitQuestion = () => {
  const question = assistantQuestion.trim();

  if (!question) return;

  setAssistantQuestion("");
  router.push(`/assistant?q=${encodeURIComponent(question)}`);
};

return (
<main className="dashboard-shell">
<style jsx>{`
.dashboard-shell {
min-height: 100vh;
display: flex;
}

    .sidebar {
      width: 258px;
      flex-shrink: 0;
      min-height: 100vh;
      padding: 27px 17px;
      background: rgba(7, 25, 31, 0.92);
      border-right: 1px solid var(--border);
      display: flex;
      flex-direction: column;
      position: sticky;
      top: 0;
      height: 100vh;
      z-index: 40;
    }

    .sidebar-brand {
      padding: 0 8px 34px;
    }

    .sidebar-label {
      padding: 0 12px;
      margin-bottom: 12px;
      color: var(--text-muted);
      font-size: 10px;
      font-weight: 800;
      letter-spacing: 0.14em;
    }

    .navigation {
      display: flex;
      flex-direction: column;
      gap: 5px;
    }

    .nav-item {
      width: 100%;
      display: flex;
      align-items: center;
      gap: 13px;
      padding: 12px;
      color: var(--text-secondary);
      border: 1px solid transparent;
      border-radius: 12px;
      background: transparent;
      text-align: left;
      font-size: 12px;
      font-weight: 600;
      transition: 180ms ease;
    }

    .nav-item:hover {
      color: var(--text-primary);
      background: rgba(255,255,255,0.04);
    }

    .nav-item.active {
      color: var(--primary);
      background: var(--primary-soft);
      border-color: rgba(85,221,192,0.15);
    }

    .nav-item.active :global(svg) {
      color: var(--primary);
    }

    .nav-bottom {
      margin-top: auto;
    }

    .support-card {
      padding: 16px;
      border: 1px solid var(--border);
      border-radius: 16px;
      background: linear-gradient(145deg, rgba(37,94,91,.24), rgba(14,40,49,.6));
      margin-bottom: 18px;
    }

    .support-icon {
      width: 34px;
      height: 34px;
      display: grid;
      place-items: center;
      color: var(--primary);
      background: var(--primary-soft);
      border-radius: 11px;
      margin-bottom: 12px;
    }

    .support-card h4 {
      font-size: 13px;
      margin-bottom: 5px;
    }

    .support-card p {
      font-size: 11px;
      line-height: 1.6;
      margin-bottom: 12px;
    }

    .support-link {
      color: var(--primary);
      font-size: 11px;
      font-weight: 700;
      background: transparent;
      border: none;
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .sidebar-footer {
      border-top: 1px solid var(--border);
      padding: 16px 8px 0;
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .avatar {
      width: 37px;
      height: 37px;
      display: grid;
      place-items: center;
      flex-shrink: 0;
      border-radius: 50%;
      color: #06231f;
      background: linear-gradient(135deg,#83f0d8,#32bda0);
      font-weight: 800;
    }

    .profile-name {
      font-size: 12px;
      font-weight: 700;
    }

    .profile-role {
      color: var(--text-muted);
      font-size: 10px;
    }

    .main-content {
      min-width: 0;
      flex: 1;
      padding: 0 35px 45px;
    }

    .topbar {
      height: 83px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 1px solid var(--border);
      margin-bottom: 34px;
    }

    .topbar-left {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .breadcrumb {
      color: var(--text-muted);
      font-size: 12px;
    }

    .breadcrumb strong {
      color: var(--text-primary);
      font-weight: 700;
    }

    .topbar-right {
      display: flex;
      align-items: center;
      gap: 13px;
    }

    .search-box {
      width: 230px;
      display: flex;
      align-items: center;
      gap: 9px;
      padding: 10px 12px;
      border: 1px solid var(--border);
      background: rgba(255,255,255,.025);
      border-radius: 11px;
      color: var(--text-muted);
    }

    .search-box input {
      width: 100%;
      color: var(--text-primary);
      background: transparent;
      border: none;
      outline: none;
      font-size: 11px;
    }

    .icon-button {
      width: 39px;
      height: 39px;
      display: grid;
      place-items: center;
      position: relative;
      color: var(--text-secondary);
      background: rgba(255,255,255,.035);
      border: 1px solid var(--border);
      border-radius: 11px;
    }

    .notification-dot {
      position: absolute;
      width: 7px;
      height: 7px;
      top: 8px;
      right: 8px;
      background: var(--red);
      border-radius: 50%;
    }

    .welcome-row {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      gap: 20px;
      margin-bottom: 27px;
    }

    .welcome-row h1 {
      margin-top: 8px;
      font-size: clamp(26px, 3vw, 36px);
    }

    .welcome-row p {
      margin-top: 9px;
      font-size: 12px;
    }

    .date-pill {
      display: flex;
      align-items: center;
      gap: 8px;
      color: var(--text-secondary);
      background: rgba(255,255,255,.035);
      border: 1px solid var(--border);
      border-radius: 11px;
      padding: 10px 13px;
      font-size: 11px;
      white-space: nowrap;
    }

    .hero-card {
      min-height: 250px;
      padding: 29px 31px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 25px;
      overflow: hidden;
      position: relative;
      background:
        radial-gradient(circle at 80% 50%, rgba(66,190,166,.2), transparent 32%),
        linear-gradient(115deg,#103b3e,#103039 58%,#122b3d);
      border: 1px solid rgba(109,225,200,.18);
      border-radius: 24px;
      margin-bottom: 29px;
    }

    .hero-card::after {
      content: "";
      position: absolute;
      width: 300px;
      height: 300px;
      border: 1px solid rgba(125,235,215,.09);
      border-radius: 50%;
      right: 9%;
      top: -100px;
      box-shadow: 0 0 0 28px rgba(125,235,215,.025), 0 0 0 58px rgba(125,235,215,.02);
      pointer-events: none;
    }

    .hero-content {
      max-width: 520px;
      position: relative;
      z-index: 2;
    }

    .hero-tag {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      color: #8af0d9;
      font-size: 10px;
      font-weight: 800;
      letter-spacing: .13em;
      margin-bottom: 15px;
    }

    .hero-content h2 {
      font-size: clamp(22px, 3vw, 30px);
      max-width: 440px;
      line-height: 1.35;
    }

    .hero-content p {
      max-width: 420px;
      margin-top: 10px;
      font-size: 12px;
      color: #b4d1cc;
    }

    .hero-actions {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
      margin-top: 22px;
    }

    .hero-visual {
      width: 190px;
      height: 190px;
      flex-shrink: 0;
      display: grid;
      place-items: center;
      position: relative;
      z-index: 1;
    }

    .orb {
      width: 145px;
      height: 145px;
      display: grid;
      place-items: center;
      color: #9af3df;
      border: 1px solid rgba(133,240,215,.35);
      border-radius: 50%;
      background: radial-gradient(circle at 35% 30%,rgba(120,242,217,.24),rgba(26,103,98,.1) 65%);
      box-shadow: 0 0 45px rgba(85,221,192,.15), inset 0 0 35px rgba(85,221,192,.09);
      animation: float 5s ease-in-out infinite;
    }

    .orb-ring {
      position: absolute;
      inset: 8px;
      border: 1px solid rgba(133,240,215,.19);
      border-radius: 50%;
      animation: rotate 18s linear infinite;
    }

    .orb-ring::before {
      content: "";
      width: 8px;
      height: 8px;
      background: #80f1d5;
      border-radius: 50%;
      position: absolute;
      top: 20px;
      left: 30px;
      box-shadow: 0 0 14px #80f1d5;
    }

    .metrics-grid {
      display: grid;
      grid-template-columns: repeat(4,minmax(0,1fr));
      gap: 15px;
      margin-bottom: 36px;
    }

    .metric-card {
      min-width: 0;
      padding: 19px;
      border: 1px solid var(--border);
      background: linear-gradient(145deg,rgba(18,48,57,.85),rgba(10,31,39,.85));
      border-radius: 17px;
    }

    .metric-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }

    .metric-icon {
      width: 37px;
      height: 37px;
      display: grid;
      place-items: center;
      border-radius: 11px;
    }

    .mint { color: #69e3c5; background: rgba(85,221,192,.11); }
    .blue { color: #80baff; background: rgba(128,186,255,.11); }
    .purple { color: #b6a0ff; background: rgba(182,160,255,.11); }
    .orange { color: #ffbd83; background: rgba(255,189,131,.11); }
    .pink { color: #ff9fc5; background: rgba(255,159,197,.11); }
    .cyan { color: #7bd8e8; background: rgba(123,216,232,.11); }

    .metric-label {
      color: var(--text-secondary);
      font-size: 11px;
      font-weight: 600;
      margin-top: 15px;
    }

    .metric-value {
      font-family: "Manrope",sans-serif;
      font-size: 27px;
      font-weight: 800;
      letter-spacing: -1px;
      margin-top: 3px;
    }

    .metric-unit {
      color: var(--text-muted);
      font-size: 10px;
      margin-left: 5px;
      font-weight: 600;
    }

    .metric-status {
      color: var(--text-muted);
      font-size: 10px;
      margin-top: 6px;
    }

    .section-heading {
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      gap: 15px;
      margin-bottom: 17px;
    }

    .section-heading h3 {
      font-size: 18px;
    }

    .section-heading p {
      font-size: 11px;
      margin-top: 4px;
    }

    .text-link {
      display: flex;
      align-items: center;
      gap: 5px;
      color: var(--primary);
      background: transparent;
      border: none;
      font-size: 11px;
      font-weight: 700;
      white-space: nowrap;
    }

    .tools-grid {
      display: grid;
      grid-template-columns: repeat(3,minmax(0,1fr));
      gap: 14px;
      margin-bottom: 36px;
    }

    .tool-card {
      min-width: 0;
      padding: 19px;
      border: 1px solid var(--border);
      border-radius: 17px;
      background: rgba(15,42,50,.77);
      text-align: left;
      transition: 200ms ease;
    }

    .tool-card:hover {
      transform: translateY(-3px);
      border-color: rgba(85,221,192,.35);
      background: rgba(18,53,59,.9);
    }

    .tool-card-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 17px;
    }

    .tool-icon {
      width: 43px;
      height: 43px;
      display: grid;
      place-items: center;
      border-radius: 13px;
    }

    .tool-label {
      color: var(--text-muted);
      font-size: 9px;
      font-weight: 800;
      letter-spacing: .08em;
    }

    .tool-card h4 {
      font-size: 13px;
      margin-bottom: 6px;
    }

    .tool-card p {
      font-size: 10px;
      line-height: 1.65;
      min-height: 34px;
    }

    .tool-arrow {
      display: flex;
      justify-content: flex-end;
      color: var(--text-muted);
      margin-top: 13px;
    }

    .bottom-grid {
      display: grid;
      grid-template-columns: 1.4fr 1fr;
      gap: 17px;
    }

    .assistant-card,
    .safety-card {
      padding: 22px;
      border: 1px solid var(--border);
      border-radius: 19px;
      background: rgba(14,40,49,.75);
    }

    .assistant-heading {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 17px;
    }

    .assistant-icon {
      width: 42px;
      height: 42px;
      display: grid;
      place-items: center;
      color: var(--primary);
      background: var(--primary-soft);
      border-radius: 13px;
    }

    .assistant-heading h3 {
      font-size: 14px;
    }

    .assistant-heading p {
      font-size: 10px;
      margin-top: 3px;
    }

    .assistant-input {
      display: flex;
      align-items: center;
      gap: 9px;
      padding: 7px;
      background: rgba(3,20,26,.65);
      border: 1px solid var(--border-strong);
      border-radius: 13px;
    }

    .assistant-input input {
      flex: 1;
      min-width: 0;
      padding: 8px;
      background: transparent;
      border: none;
      outline: none;
      color: var(--text-primary);
      font-size: 11px;
    }

    .send-button {
      width: 36px;
      height: 36px;
      display: grid;
      place-items: center;
      color: #06231f;
      background: var(--primary);
      border: none;
      border-radius: 10px;
    }

    .suggestions {
      display: flex;
      flex-wrap: wrap;
      gap: 7px;
      margin-top: 13px;
    }

    .suggestion {
      padding: 6px 9px;
      color: var(--text-secondary);
      border: 1px solid var(--border);
      background: rgba(255,255,255,.025);
      border-radius: 20px;
      font-size: 9px;
    }

    .suggestion:hover {
      color: var(--primary);
      border-color: rgba(85,221,192,.3);
    }

    .safety-card {
      background: linear-gradient(145deg,rgba(28,64,64,.35),rgba(14,40,49,.8));
    }

    .safety-icon {
      width: 38px;
      height: 38px;
      display: grid;
      place-items: center;
      color: var(--green);
      background: rgba(115,223,172,.1);
      border-radius: 12px;
      margin-bottom: 13px;
    }

    .safety-card h3 {
      font-size: 14px;
      margin-bottom: 7px;
    }

    .safety-card p {
      font-size: 10px;
      line-height: 1.8;
    }

    .footer {
      margin-top: 38px;
      padding-top: 18px;
      border-top: 1px solid var(--border);
      display: flex;
      justify-content: space-between;
      gap: 15px;
      flex-wrap: wrap;
    }

    .footer p {
      color: var(--text-muted);
      font-size: 10px;
    }

    .footer strong {
      color: var(--text-secondary);
    }

    .mobile-brand,
    .mobile-menu-button,
    .mobile-overlay {
      display: none;
    }

    .notification-panel {
      position: absolute;
      right: 0;
      top: 49px;
      width: 270px;
      padding: 16px;
      z-index: 20;
      border: 1px solid var(--border-strong);
      border-radius: 15px;
      background: #102c34;
      box-shadow: var(--shadow-soft);
    }

    .notification-panel h4 {
      font-size: 13px;
      margin-bottom: 10px;
    }

    .notification-panel p {
      font-size: 11px;
      line-height: 1.7;
    }

    .welcome-dismiss {
      color: var(--text-muted);
      background: transparent;
      border: none;
    }

    @keyframes float {
      0%,100% { transform: translateY(0); }
      50% { transform: translateY(-9px); }
    }

    @keyframes rotate {
      to { transform: rotate(360deg); }
    }

    @media(max-width:1100px) {
      .sidebar { width: 225px; }
      .main-content { padding-inline: 23px; }
      .metrics-grid { grid-template-columns: repeat(2,minmax(0,1fr)); }
      .tools-grid { grid-template-columns: repeat(2,minmax(0,1fr)); }
    }

    @media(max-width:760px) {
      .sidebar {
        position: fixed;
        left: -280px;
        top: 0;
        width: 265px;
        transition: left 220ms ease;
        box-shadow: var(--shadow-soft);
      }

      .sidebar.mobile-open {
        left: 0;
      }

      .mobile-overlay {
        display: block;
        position: fixed;
        inset: 0;
        z-index: 35;
        background: rgba(0,0,0,.55);
      }

      .mobile-menu-button {
        display: grid;
        place-items: center;
        width: 38px;
        height: 38px;
        color: var(--text-primary);
        background: rgba(255,255,255,.04);
        border: 1px solid var(--border);
        border-radius: 10px;
      }

      .main-content {
        width: 100%;
        padding: 0 17px 30px;
      }

      .topbar {
        height: 69px;
        margin-bottom: 25px;
      }

      .topbar-right { gap: 8px; }
      .search-box { display: none; }

      .welcome-row {
        align-items: flex-start;
        flex-direction: column;
        margin-bottom: 20px;
      }

      .welcome-row h1 { font-size: 27px; }

      .hero-card {
        padding: 23px 19px;
        min-height: 225px;
      }

      .hero-visual {
        width: 110px;
        height: 130px;
      }

      .orb {
        width: 105px;
        height: 105px;
      }

      .hero-actions { gap: 8px; }
      .hero-actions :global(.btn) { font-size: 10px; padding: 9px 12px; }
      .metrics-grid { gap: 10px; }
      .metric-card { padding: 14px; }
      .metric-value { font-size: 23px; }
      .tools-grid { gap: 10px; }
      .tool-card { padding: 14px; }
      .bottom-grid { grid-template-columns: 1fr; }
      .footer { margin-top: 27px; }
    }

     @media(max-width:430px) {
      .hero-visual { display: none; }
      .hero-card { min-height: 0; }
      .metrics-grid { grid-template-columns: repeat(2,minmax(0,1fr)); }
      .tools-grid { grid-template-columns: repeat(2,minmax(0,1fr)); }
      .tool-card p { min-height: 48px; }
      .metric-label { font-size: 10px; }
      .topbar-right .icon-button { width: 36px; height: 36px; }
    }
  `}</style>

  {mobileMenuOpen && (
    <button
      className="mobile-overlay"
      onClick={() => setMobileMenuOpen(false)}
      aria-label="Close navigation"
    />
  )}

  <aside className={`sidebar ${mobileMenuOpen ? "mobile-open" : ""}`}>
    <div className="sidebar-brand">
      <div className="brand">
        <div className="brand-mark">
          <HeartPulse size={23} />
        </div>
        <div className="brand-name">
          MedNexa <span>AI</span>
        </div>
      </div>
    </div>

    <div className="sidebar-label">WORKSPACE</div>

    <nav className="navigation">
      {navigation.map((item) => {
        const Icon = item.icon;
        return (
          <button
            key={item.label}
            onClick={() => openSection(item.label)}
            className={`nav-item ${activeNav === item.label ? "active" : ""}`}
          >
            <Icon size={18} />
            <span>{item.label}</span>
            {item.label === "AI Health Assistant" && (
              <Sparkles size={13} style={{ marginLeft: "auto" }} />
            )}
          </button>
        );
      })}
    </nav>

    <div className="nav-bottom">
      <div className="support-card">
        <div className="support-icon">
          <CircleHelp size={19} />
        </div>
        <h4>Need assistance?</h4>
        <p>Find answers about using your MedNexa AI platform.</p>
        <button className="support-link" onClick={() => alert("Support centre will be connected in a future development step.")}>
          Visit help centre <ArrowRight size={13} />
        </button>
      </div>

      <div className="sidebar-footer">
        <div className="avatar">M</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="profile-name">My Health Space</div>
          <div className="profile-role">Personal account</div>
        </div>
        <ChevronDown size={15} color="var(--text-muted)" />
      </div>
    </div>
  </aside>

  <section className="main-content">
    <header className="topbar">
      <div className="topbar-left">
        <button
          className="mobile-menu-button"
          onClick={() => setMobileMenuOpen(true)}
          aria-label="Open navigation"
        >
          <Menu size={19} />
        </button>

        <div className="breadcrumb">
          Workspace <ChevronRight size={12} style={{ display: "inline" }} />{" "}
          <strong>{activeNav}</strong>
        </div>
      </div>

      <div className="topbar-right">
        <label className="search-box">
          <Search size={15} />
          <input
            placeholder="Search health information..."
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
          />
        </label>

        <div style={{ position: "relative" }}>
          <button
            className="icon-button"
            onClick={() => setNotificationsOpen(!notificationsOpen)}
            aria-label="Notifications"
          >
            <Bell size={17} />
            <span className="notification-dot" />
          </button>

          {notificationsOpen && (
            <div className="notification-panel">
              <h4>Notifications</h4>
              <p>You are all set. Your health reminders and important updates will appear here when notifications are enabled.</p>
            </div>
          )}
        </div>

        <div className="avatar">M</div>
      </div>
    </header>

    <div className="welcome-row">
      <div>
        <span className="eyebrow">YOUR INTELLIGENT HEALTH SPACE</span>
        <h1>Welcome to MedNexa AI</h1>
        <p>Your health journey, organized in one intelligent space.</p>
      </div>

      <div className="date-pill">
        <CalendarDays size={15} />
        {new Date().toLocaleDateString("en-NG", {
          weekday: "short",
          day: "numeric",
          month: "short",
          year: "numeric",
        })}
      </div>
    </div>

    {!welcomeDismissed && (
      <section className="hero-card">
        <div className="hero-content">
          <div className="hero-tag">
            <Sparkles size={14} /> INTELLIGENT HEALTHCARE
          </div>

          <h2>
            Better understanding.
            <br />
            More informed health decisions.
          </h2>

          <p>
            Explore health information, organize your records and get
            guided health education with MedNexa AI.
          </p>

          <div className="hero-actions">
            <button
              className="btn btn-primary"
              onClick={() => openSection("AI Health Assistant")}
            >
              <MessageCircle size={15} />
              Explore AI Assistant
            </button>

            <button
              className="btn btn-secondary"
              onClick={() => openSection("Medical Library")}
            >
              <BookOpen size={15} />
              Medical Library
            </button>
          </div>
        </div>

        <button
          className="welcome-dismiss"
          onClick={() => setWelcomeDismissed(true)}
          aria-label="Dismiss welcome panel"
          style={{ position: "absolute", top: 14, right: 14, zIndex: 3 }}
        >
          <X size={16} />
        </button>

        <div className="hero-visual" aria-hidden="true">
          <div className="orb-ring" />
          <div className="orb">
            <HeartPulse size={67} strokeWidth={1.25} />
          </div>
        </div>
      </section>
    )}

    <div className="section-heading">
      <div>
        <h3>Health Overview</h3>
        <p>Your recorded health measurements will appear here.</p>
      </div>
      <button
        className="text-link"
        onClick={() => openSection("My Health Records")}
      >
        View records <ArrowRight size={14} />
      </button>
    </div>

    <section className="metrics-grid">
      {quickMetrics.map((metric) => {
        const Icon = metric.icon;

        return (
          <div className="metric-card" key={metric.label}>
            <div className="metric-top">
              <div className={`metric-icon ${metric.color}`}>
                <Icon size={19} />
              </div>
              <span className="badge">NOT RECORDED</span>
            </div>

            <div className="metric-label">{metric.label}</div>

            <div className="metric-value">
              {metric.value}
              <span className="metric-unit">{metric.unit}</span>
            </div>

            <div className="metric-status">{metric.status}</div>
          </div>
        );
      })}
    </section>

    <div className="section-heading">
      <div>
        <h3>Explore Health Services</h3>
        <p>Tools designed to support your health journey.</p>
      </div>
      <button
        className="text-link"
        onClick={() => openSection("Health Assessment")}
      >
        Explore services <ArrowRight size={14} />
      </button>
    </div>

    <section className="tools-grid">
      {healthTools.map((tool) => {
        const Icon = tool.icon;

        return (
          <button
            className="tool-card"
            key={tool.title}
            onClick={() => openSection(tool.title)}
          >
            <div className="tool-card-top">
              <div className={`tool-icon ${tool.color}`}>
                <Icon size={21} />
              </div>
              <span className="tool-label">{tool.label}</span>
            </div>

            <h4>{tool.title}</h4>
            <p>{tool.description}</p>

            <div className="tool-arrow">
              <ArrowUpRight size={17} />
            </div>
          </button>
        );
      })}
    </section>

    <section className="bottom-grid">
      <div className="assistant-card">
        <div className="assistant-heading">
          <div className="assistant-icon">
            <Brain size={21} />
          </div>
          <div>
            <h3>Ask MedNexa AI</h3>
            <p>Start with a health education question.</p>
          </div>
        </div>

        <div className="assistant-input">
          <input
            value={assistantQuestion}
            onChange={(event) =>
              setAssistantQuestion(event.target.value)
            }
            onKeyDown={(event) => {
              if (event.key === "Enter") submitQuestion();
            }}
            placeholder="Ask about a health topic..."
          />

          <button
            className="send-button"
            onClick={submitQuestion}
            aria-label="Send question"
          >
            <ArrowRight size={17} />
          </button>
        </div>

        <div className="suggestions">
          {[
            "Blood pressure basics",
            "Skin health",
            "Healthy pregnancy",
          ].map((suggestion) => (
            <button
              key={suggestion}
              className="suggestion"
              onClick={() => setAssistantQuestion(suggestion)}
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>

      <div className="safety-card">
        <div className="safety-icon">
          <ShieldCheck size={21} />
        </div>
        <h3>Your health deserves responsible care.</h3>
        <p>
          MedNexa AI provides health education and information support.
          It does not replace a qualified healthcare professional,
          medical examination or emergency services.
        </p>
      </div>
    </section>

    <footer className="footer">
      <p>
        © {new Date().getFullYear()} <strong>MedNexa AI</strong>.
        All rights reserved.
      </p>
      <p>Created by Ayanfe Innovation Labs Limited.</p>
    </footer>
  </section>
</main>
); }
