import Link from "next/link";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Brain,
  CheckCircle2,
  ChevronRight,
  HeartPulse,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  BookOpen,
  ScanFace,
  FileHeart,
  Menu,
  Globe2,
  Microscope,
  Heart,
} from "lucide-react";

const services = [
  {
    icon: Brain,
    title: "AI Health Assistant",
    description:
      "Explore health questions and understand medical information through guided AI-powered health education.",
    tag: "INTELLIGENT ASSISTANCE",
  },
  {
    icon: BookOpen,
    title: "Medical Knowledge Library",
    description:
      "Discover structured information about medical conditions, symptoms, prevention and treatment options.",
    tag: "MEDICAL KNOWLEDGE",
  },
  {
    icon: Activity,
    title: "Health Assessment",
    description:
      "Explore symptoms, understand possible health concerns and learn when professional care may be needed.",
    tag: "HEALTH INSIGHTS",
  },
  {
    icon: Heart,
    title: "Pregnancy Care",
    description:
      "Access pregnancy education, maternal health information and helpful pregnancy tracking tools.",
    tag: "MATERNAL HEALTH",
  },
  {
    icon: FileHeart,
    title: "Personal Health Records",
    description:
      "Keep your health information, reports and measurements organised in one private workspace.",
    tag: "YOUR HEALTH SPACE",
  },
  {
    icon: ScanFace,
    title: "Nexa FingerScan",
    description:
      "Explore experimental camera-based wellness technology with clear measurement limitations.",
    tag: "EXPERIMENTAL TECHNOLOGY",
  },
];

const principles = [
  "Health information designed to be understandable",
  "Privacy-conscious personal health organisation",
  "Evidence-aware medical knowledge",
  "Responsible AI with clear limitations",
];

export default function LandingPage() {
  return (
    <main className="landing">
      <style>{`
        .landing {
          min-height: 100vh;
          overflow: hidden;
          background:
            radial-gradient(ellipse at 78% 10%, rgba(45,180,153,.13), transparent 32%),
            radial-gradient(ellipse at 5% 40%, rgba(61,123,169,.10), transparent 35%),
            #07191f;
        }

        .landing-container {
          width: min(1160px, calc(100% - 44px));
          margin: auto;
        }

        .landing-nav {
          height: 84px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid rgba(183,220,218,.09);
          position: relative;
          z-index: 5;
        }

        .landing-logo {
          display: flex;
          align-items: center;
          gap: 11px;
        }

        .landing-logo-icon {
          width: 43px;
          height: 43px;
          display: grid;
          place-items: center;
          border-radius: 14px;
          color: #06231f;
          background: linear-gradient(145deg,#83f0d8,#32bda0);
          box-shadow: 0 7px 25px rgba(85,221,192,.17);
        }

        .landing-logo-name {
          font-family: Manrope,sans-serif;
          font-size: 19px;
          font-weight: 800;
          letter-spacing: -.8px;
          color: #f0f8f7;
        }

        .landing-logo-name span {
          color: #55ddc0;
        }

        .landing-nav-links {
          display: flex;
          align-items: center;
          gap: 30px;
        }

        .landing-nav-links a {
          color: #a5bfbd;
          font-size: 12px;
          font-weight: 600;
          transition: color .2s;
        }

        .landing-nav-links a:hover {
          color: #55ddc0;
        }

        .landing-actions {
          display: flex;
          align-items: center;
          gap: 11px;
        }

        .landing-btn {
          display: inline-flex;
          justify-content: center;
          align-items: center;
          gap: 9px;
          min-height: 45px;
          padding: 11px 19px;
          border-radius: 12px;
          font-size: 12px;
          font-weight: 800;
          transition: .2s ease;
        }

        .landing-btn-primary {
          color: #06231f;
          background: linear-gradient(135deg,#83f0d8,#32bda0);
          box-shadow: 0 7px 25px rgba(85,221,192,.15);
        }

        .landing-btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(85,221,192,.27);
        }

        .landing-btn-secondary {
          color: #e4f3f0;
          border: 1px solid rgba(183,220,218,.17);
          background: rgba(255,255,255,.035);
        }

        .landing-hero {
          min-height: 625px;
          display: grid;
          grid-template-columns: 1.1fr .9fr;
          align-items: center;
          gap: 40px;
          padding-block: 70px;
        }

        .landing-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          color: #73e6ca;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .16em;
          padding: 9px 13px;
          border: 1px solid rgba(85,221,192,.19);
          background: rgba(85,221,192,.055);
          border-radius: 30px;
        }

        .landing-eyebrow span {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #55ddc0;
          box-shadow: 0 0 12px #55ddc0;
        }

        .landing-hero h1 {
          max-width: 650px;
          margin-top: 25px;
          font-size: clamp(42px,6vw,69px);
          line-height: 1.08;
          letter-spacing: -3.5px;
          font-weight: 800;
        }

        .landing-gradient {
          color: transparent;
          background: linear-gradient(100deg,#8af0d9,#83bfff);
          background-clip: text;
          -webkit-background-clip: text;
        }

        .landing-hero-copy {
          max-width: 510px;
          margin-top: 22px;
          color: #a5bfbd;
          font-size: 14px;
          line-height: 1.9;
        }

        .landing-hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 30px;
        }

        .landing-trust {
          display: flex;
          flex-wrap: wrap;
          gap: 20px;
          margin-top: 35px;
        }

        .landing-trust-item {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #8daaa7;
          font-size: 10px;
        }

        .landing-trust-item svg {
          color: #55ddc0;
        }

        .landing-visual {
          min-height: 420px;
          display: grid;
          place-items: center;
          position: relative;
        }

        .landing-orbit {
          width: 350px;
          height: 350px;
          position: absolute;
          border: 1px solid rgba(110,226,203,.13);
          border-radius: 50%;
          box-shadow:
            0 0 0 35px rgba(85,221,192,.025),
            0 0 0 75px rgba(85,221,192,.018);
        }

        .landing-orbit::before,
        .landing-orbit::after {
          content: "";
          position: absolute;
          width: 9px;
          height: 9px;
          border-radius: 50%;
          background: #73ebd0;
          box-shadow: 0 0 17px #73ebd0;
        }

        .landing-orbit::before {
          top: 44px;
          right: 45px;
        }

        .landing-orbit::after {
          bottom: 42px;
          left: 35px;
          width: 6px;
          height: 6px;
        }

        .landing-medical-core {
          width: 235px;
          height: 235px;
          display: grid;
          place-items: center;
          position: relative;
          z-index: 2;
          color: #9af4df;
          border: 1px solid rgba(126,239,215,.36);
          border-radius: 50%;
          background:
            radial-gradient(circle at 35% 25%,rgba(118,240,216,.23),transparent 65%),
            linear-gradient(145deg,rgba(24,91,85,.75),rgba(8,36,46,.9));
          box-shadow:
            0 0 70px rgba(85,221,192,.13),
            inset 0 0 50px rgba(85,221,192,.09);
          animation: landingFloat 5s ease-in-out infinite;
        }

        .landing-medical-core::before {
          content: "";
          position: absolute;
          inset: 13px;
          border: 1px solid rgba(130,240,216,.18);
          border-radius: 50%;
        }

        .landing-core-icon {
          display: grid;
          place-items: center;
          gap: 8px;
        }

        .landing-core-icon span {
          color: #a4ded2;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: .17em;
        }

        .landing-float-card {
          position: absolute;
          z-index: 3;
          display: flex;
          align-items: center;
          gap: 11px;
          padding: 13px 15px;
          border: 1px solid rgba(183,220,218,.16);
          border-radius: 15px;
          background: rgba(11,38,45,.9);
          backdrop-filter: blur(18px);
          box-shadow: 0 15px 45px rgba(0,0,0,.2);
        }

        .landing-float-card strong {
          display: block;
          color: #effbf8;
          font-size: 11px;
        }

        .landing-float-card small {
          display: block;
          margin-top: 3px;
          color: #8daaa7;
          font-size: 9px;
        }

        .landing-float-one {
          top: 65px;
          right: -4px;
        }

        .landing-float-two {
          bottom: 55px;
          left: -8px;
        }

        .landing-float-icon {
          width: 35px;
          height: 35px;
          display: grid;
          place-items: center;
          color: #65e2c5;
          border-radius: 11px;
          background: rgba(85,221,192,.11);
        }

        .landing-section {
          padding-block: 85px;
          border-top: 1px solid rgba(183,220,218,.08);
        }

        .landing-section-heading {
          max-width: 660px;
          margin-bottom: 35px;
        }

        .landing-section-heading h2 {
          margin-top: 13px;
          font-size: clamp(28px,4vw,42px);
          line-height: 1.2;
        }

        .landing-section-heading p {
          margin-top: 12px;
          font-size: 13px;
          line-height: 1.8;
        }

        .landing-service-grid {
          display: grid;
          grid-template-columns: repeat(3,minmax(0,1fr));
          gap: 16px;
        }

        .landing-service {
          min-height: 225px;
          padding: 23px;
          border: 1px solid rgba(183,220,218,.11);
          border-radius: 19px;
          background: linear-gradient(145deg,rgba(18,48,57,.8),rgba(10,31,39,.85));
          transition: .25s ease;
        }

        .landing-service:hover {
          transform: translateY(-5px);
          border-color: rgba(85,221,192,.3);
          box-shadow: 0 15px 45px rgba(0,0,0,.16);
        }

        .landing-service-icon {
          width: 45px;
          height: 45px;
          display: grid;
          place-items: center;
          color: #72e8cb;
          background: rgba(85,221,192,.1);
          border-radius: 13px;
        }

        .landing-service-tag {
          display: block;
          margin-top: 19px;
          color: #69d9bd;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: .1em;
        }

        .landing-service h3 {
          margin-top: 7px;
          font-size: 16px;
        }

        .landing-service p {
          margin-top: 8px;
          font-size: 11px;
          line-height: 1.8;
        }

        .landing-service-arrow {
          display: flex;
          justify-content: flex-end;
          margin-top: 12px;
          color: #6de3c6;
        }

        .landing-about {
          display: grid;
          grid-template-columns: .9fr 1.1fr;
          align-items: center;
          gap: 65px;
          padding: 40px;
          border: 1px solid rgba(85,221,192,.15);
          border-radius: 25px;
          background:
            radial-gradient(circle at 10% 20%,rgba(85,221,192,.11),transparent 40%),
            linear-gradient(120deg,#10353a,#0d2935);
        }

        .landing-about-visual {
          min-height: 270px;
          display: grid;
          place-items: center;
          color: #83efd7;
          border: 1px solid rgba(85,221,192,.17);
          border-radius: 20px;
          background: rgba(5,28,34,.35);
        }

        .landing-about h2 {
          font-size: clamp(27px,4vw,39px);
        }

        .landing-about p {
          margin-top: 14px;
          font-size: 12px;
          line-height: 1.9;
        }

        .landing-principles {
          display: grid;
          gap: 13px;
          margin-top: 22px;
        }

        .landing-principle {
          display: flex;
          align-items: center;
          gap: 10px;
          color: #c2d9d5;
          font-size: 11px;
        }

        .landing-principle svg {
          flex-shrink: 0;
          color: #65dfc2;
        }

        .landing-cta {
          margin-top: 85px;
          padding: 55px 25px;
          text-align: center;
          border: 1px solid rgba(85,221,192,.2);
          border-radius: 25px;
          background:
            radial-gradient(ellipse at 50% 0%,rgba(85,221,192,.15),transparent 65%),
            #0d2b33;
        }

        .landing-cta h2 {
          margin-top: 13px;
          font-size: clamp(27px,4vw,42px);
        }

        .landing-cta p {
          max-width: 550px;
          margin: 13px auto 23px;
          font-size: 12px;
          line-height: 1.8;
        }

        .landing-footer {
          margin-top: 80px;
          padding-block: 27px;
          border-top: 1px solid rgba(183,220,218,.09);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          flex-wrap: wrap;
        }

        .landing-footer p,
        .landing-footer a {
          color: #789694;
          font-size: 10px;
        }

        .landing-footer-links {
          display: flex;
          gap: 20px;
        }

        @keyframes landingFloat {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }

        @media(max-width:900px) {
          .landing-nav-links { display: none; }
          .landing-hero { grid-template-columns: 1fr  .8fr; gap: 10px; }
          .landing-visual { transform: scale(.85); }
          .landing-service-grid { grid-template-columns: repeat(2,minmax(0,1fr)); }
          .landing-about { gap: 30px; padding: 27px; }
        }

        @media(max-width:650px) {
          .landing-container { width: calc(100% - 32px); }
          .landing-nav { height: 72px; }
          .landing-logo-name { font-size: 17px; }
          .landing-logo-icon { width: 39px; height: 39px; }
          .landing-actions { gap: 7px; }
          .landing-actions .landing-btn { min-height: 39px; padding: 8px 11px; font-size: 10px; }
          .landing-hero {
            min-height: 0;
            display: flex;
            flex-direction: column;
            align-items: stretch;
            padding-block: 65px 45px;
          }
          .landing-hero h1 {
            font-size: clamp(41px,12vw,57px);
            letter-spacing: -2.5px;
          }
          .landing-hero-copy { font-size: 13px; }
          .landing-visual {
            min-height: 330px;
            transform: scale(.83);
            margin: -5px 0;
          }
          .landing-orbit { width: 300px; height: 300px; }
          .landing-medical-core { width: 205px; height: 205px; }
          .landing-float-one { right: -5px; }
          .landing-float-two { left: -5px; }
          .landing-section { padding-block: 60px; }
          .landing-service-grid { grid-template-columns: 1fr; }
          .landing-service { min-height: 0; }
          .landing-about { grid-template-columns: 1fr; padding: 20px; }
          .landing-about-visual { min-height: 190px; }
          .landing-cta { margin-top: 55px; padding: 38px 19px; }
          .landing-footer { margin-top: 55px; }
        }

        @media(prefers-reduced-motion:reduce) {
          .landing-medical-core { animation: none; }
          .landing-service { transition: none; }
        }
      `}</style>

      <div className="landing-container">
        <nav className="landing-nav">
          <Link href="/" className="landing-logo">
            <div className="landing-logo-icon">
              <HeartPulse size={23} />
            </div>
            <div className="landing-logo-name">
              MedNexa <span>AI</span>
            </div>
          </Link>

          <div className="landing-nav-links">
            <a href="#services">Platform</a>
            <a href="#about">About us</a>
            <a href="#principles">Our principles</a>
          </div>

          <div className="landing-actions">
            <Link href="/login" className="landing-btn landing-btn-secondary">
              Sign in
            </Link>
            <Link href="/register" className="landing-btn landing-btn-primary">
              Get started <ArrowRight size={14} />
            </Link>
          </div>
        </nav>

        <section className="landing-hero">
          <div>
            <div className="landing-eyebrow">
              <span />
              INTELLIGENT HEALTHCARE. BETTER LIVING.
            </div>

            <h1>
              A smarter way to
              <br />
              understand <span className="landing-gradient">your health.</span>
            </h1>

            <p className="landing-hero-copy">
              Meet MedNexa AI — an intelligent healthcare platform
              bringing medical knowledge, health education and personal
              health organisation together in one thoughtful experience.
            </p>

            <div className="landing-hero-actions">
              <Link href="/register" className="landing-btn landing-btn-primary">
                Explore MedNexa AI <ArrowRight size={16} />
              </Link>

              <a href="#services" className="landing-btn landing-btn-secondary">
                Discover the platform <ChevronRight size={15} />
              </a>
            </div>

            <div className="landing-trust">
              <div className="landing-trust-item">
                <ShieldCheck size={15} /> Privacy-conscious design
              </div>
              <div className="landing-trust-item">
                <BookOpen size={15} /> Health education
              </div>
              <div className="landing-trust-item">
                <Globe2 size={15} /> Built for broader access
              </div>
            </div>
          </div>

          <div className="landing-visual">
            <div className="landing-orbit" />

            <div className="landing-medical-core">
              <div className="landing-core-icon">
                <HeartPulse size={85} strokeWidth={1.15} />
                <span>MEDNEXA INTELLIGENCE</span>
              </div>
            </div>

            <div className="landing-float-card landing-float-one">
              <div className="landing-float-icon">
                <Brain size={19} />
              </div>
              <div>
                <strong>Intelligent assistance</strong>
                <small>Health information support</small>
              </div>
            </div>

            <div className="landing-float-card landing-float-two">
              <div className="landing-float-icon">
                <ShieldCheck size={19} />
              </div>
              <div>
                <strong>Responsible healthcare</strong>
                <small>Designed with safety in mind</small>
              </div>
            </div>
          </div>
        </section>

        <section className="landing-section" id="services">
          <div className="landing-section-heading">
            <span className="landing-eyebrow">
              <span /> THE MEDNEXA PLATFORM
            </span>
              <h2>
              More than information.
              <br />
              <span className="landing-gradient">
                A connected health experience.
              </span>
            </h2>
            <p>
              Explore a growing collection of healthcare tools designed
              to make health information easier to access, understand
              and organise.
            </p>
          </div>

          <div className="landing-service-grid">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <Link
                  href="/register"
                  className="landing-service"
                  key={service.title}
                >
                  <div className="landing-service-icon">
                    <Icon size={22} />
                  </div>

                  <span className="landing-service-tag">
                    {service.tag}
                  </span>

                  <h3>{service.title}</h3>
                  <p>{service.description}</p>

                  <div className="landing-service-arrow">
                    <ArrowUpRight size={18} />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="landing-section" id="about">
          <div className="landing-about">
            <div className="landing-about-visual">
              <div style={{ textAlign: "center" }}>
                <div style={{ display: "flex", justifyContent: "center" }}>
                  <Stethoscope size={76} strokeWidth={1.1} />
                </div>
                <div style={{
                  marginTop: 15,
                  color: "#9bd9cc",
                  fontSize: 10,
                  fontWeight: 800,
                  letterSpacing: ".15em"
                }}>
                  TECHNOLOGY MEETS HEALTHCARE
                </div>
              </div>
            </div>

            <div>
              <span className="landing-eyebrow">
                <span /> OUR MISSION
              </span>

              <h2>
                Making health knowledge more accessible.
              </h2>

              <p>
                We believe people deserve clearer access to health
                information and better ways to organise their personal
                health journey. MedNexa AI brings technology and
                responsible health education together to support
                more informed conversations about health.
              </p>

              <div className="landing-principles">
                {principles.map((principle) => (
                  <div className="landing-principle" key={principle}>
                    <CheckCircle2 size={16} />
                    {principle}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="landing-section" id="principles">
          <div className="landing-section-heading">
            <span className="landing-eyebrow">
              <span /> RESPONSIBLE BY DESIGN
            </span>
            <h2>
              Technology should support
              <span className="landing-gradient"> better care.</span>
            </h2>
            <p>
              MedNexa AI is designed as a health information and
              education platform. AI-generated information can be
              incomplete or inaccurate and should not replace
              professional medical advice.
            </p>
          </div>

          <div className="landing-about">
            <div>
              <ShieldCheck size={43} color="#73e6ca" />
              <h2 style={{ marginTop: 17 }}>
                Your wellbeing comes first.
              </h2>
              <p>
                We are committed to responsible health technology,
                clear communication and appropriate professional
                care when it matters.
              </p>
            </div>

            <div className="landing-principles">
              <div className="landing-principle">
                <CheckCircle2 size={17} />
                Not a replacement for a doctor or medical examination.
              </div>
              <div className="landing-principle">
                <CheckCircle2 size={17} />
                No guarantee of diagnosis or treatment outcomes.
              </div>
              <div className="landing-principle">
                <CheckCircle2 size={17} />
                Seek emergency medical help for urgent symptoms.
              </div>
              <div className="landing-principle">
                <CheckCircle2 size={17} />
                Medical information should be reviewed by qualified professionals.
              </div>
            </div>
          </div>
        </section>

        <section className="landing-cta">
          <span className="landing-eyebrow">
            <span /> YOUR HEALTH JOURNEY STARTS HERE
          </span>

          <h2>
            Discover a more informed
            <br />
            approach to <span className="landing-gradient">your health.</span>
          </h2>

          <p>
            Explore the MedNexa AI platform and discover tools
            designed to support your health information journey.
          </p>

          <Link href="/register" className="landing-btn landing-btn-primary">
            Create your account <ArrowRight size={16} />
          </Link>
        </section>

        <footer className="landing-footer">
          <p>
            © {new Date().getFullYear()} MedNexa AI. All rights reserved.
          </p>

          <div className="landing-footer-links">
            <Link href="/login">Sign in</Link>
            <Link href="/register">Register</Link>
          </div>

          <p>Created by Ayanfe Innovation Labs Limited.</p>
        </footer>
      </div>
    </main>
  );
}
