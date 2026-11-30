"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Search,
  BookOpen,
  HeartPulse,
  ShieldCheck,
  Activity,
  AlertTriangle,
  Leaf,
  Pill,
  Stethoscope,
  ChevronRight,
  X,
  Clock,
  CheckCircle2,
  LoaderCircle,
  Info,
  Sparkles,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type MedicalArticle = {
  id: string;
  title: string;
  slug: string;
  category: string;
  body_system: string | null;
  summary: string | null;
  description: string | null;
  causes: string[] | null;
  risk_factors: string[] | null;
  symptoms: string[] | null;
  warning_signs: string[] | null;
  prevention: string[] | null;
  treatment_information: string | null;
  medication_information: string | null;
  possible_complications: string[] | null;
  severity_level: string | null;
  urgency_level: string | null;
  evidence_level: string | null;
  traditional_use: string | null;
  safety_information: string | null;
  drug_interactions: string | null;
  dosage_uncertainty: string | null;
  references: any;
};

const categories = [
  { id: "all", label: "All topics", icon: BookOpen },
  { id: "disease", label: "Diseases", icon: Activity },
  { id: "condition", label: "Conditions", icon: HeartPulse },
  { id: "symptom", label: "Symptoms", icon: AlertTriangle },
  { id: "medication", label: "Medicines", icon: Pill },
  { id: "herbal_medicine", label: "Herbal medicine", icon: Leaf },
  { id: "prevention", label: "Prevention", icon: ShieldCheck },
  { id: "emergency", label: "Emergencies", icon: AlertTriangle },
  { id: "procedure", label: "Procedures", icon: Stethoscope },
  { id: "health_topic", label: "Health topics", icon: BookOpen },
];

function readable(value: string | null | undefined) {
  if (!value) return "Not specified";

  return value
    .replace(/_/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function severityColor(value: string | null) {
  if (value === "critical") return "#f87171";
  if (value === "high") return "#fb923c";
  if (value === "moderate") return "#eab308";
  if (value === "low") return "#34d399";
  return "var(--text-muted)";
}

export default function MedicalLibraryPage() {
  const [articles, setArticles] = useState<MedicalArticle[]>([]);
  const [selected, setSelected] = useState<MedicalArticle | null>(null);
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadArticles() {
      try {
        const supabase = createClient();

        const { data, error: queryError } = await supabase
          .from("medical_knowledge")
          .select("*")
          .eq("published", true)
          .eq("review_status", "approved")
          .order("title", { ascending: true })
          .limit(200);

        if (queryError) throw queryError;

        if (active) {
          setArticles((data || []) as MedicalArticle[]);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load the medical library."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadArticles();

    return () => {
      active = false;
    };
  }, []);

  const filteredArticles = useMemo(() => {
    const term = search.trim().toLowerCase();

    return articles.filter((article) => {
      const matchesCategory =
        activeCategory === "all" ||
        article.category === activeCategory;

      const searchableText = [
        article.title,
        article.summary,
        article.description,
        article.body_system,
        ...(article.symptoms || []),
        ...(article.causes || []),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        !term || searchableText.includes(term);

      return matchesCategory && matchesSearch;
    });
  }, [articles, activeCategory, search]);

  function openArticle(article: MedicalArticle) {
    setSelected(article);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function closeArticle() {
    setSelected(null);
  }

  return (
    <main className="library-page">
      <style jsx>{`
        .library-page {
          min-height: 100vh;
          background: var(--background);
          color: var(--text-primary);
          padding-bottom: 60px;
        }

        .topbar {
          height: 76px;
          padding: 0 5%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid var(--border);
          background: var(--surface);
        }

        .back {
          display: flex;
          align-items: center;
          gap: 9px;
          color: var(--text-secondary);
          font-size: 12px;
          text-decoration: none;
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 11px;
        }

        .brand-icon {
          width: 41px;
          height: 41px;
          display: grid;
          place-items: center;
          border-radius: 13px;
          background: var(--primary-soft);
          color: var(--primary);
        }

        .brand-name {
          font-size: 14px;
          font-weight: 750;
        }

        .brand-sub {
          margin-top: 3px;
          font-size: 10px;
          color: var(--text-muted);
        }

        .verified {
          display: flex;
          align-items: center;
          gap: 7px;
          color: var(--primary);
          font-size: 10px;
        }

        .container {
          width: 100%;
          max-width: 1180px;
          margin: auto;
          padding: 35px 24px;
        }

        .hero {
          position: relative;
          overflow: hidden;
          padding: 42px;
          border: 1px solid var(--border);
          border-radius: 25px;
          background:
            radial-gradient(
              circle at 90% 20%,
              rgba(63, 200, 169, .13),
              transparent 35%
            ),
            var(--surface);
        }

        .eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: var(--primary);
          font-size: 10px;
          font-weight: 750;
          letter-spacing: 1.5px;
          text-transform: uppercase;
        }

        .hero h1 {
          max-width: 620px;
          margin-top: 18px;
          font-size: clamp(29px, 5vw, 48px);
          line-height: 1.12;
          letter-spacing: -1.8px;
        }

        .hero p {
          max-width: 600px;
          margin-top: 15px;
          color: var(--text-secondary);
          font-size: 13px;
          line-height: 1.9;
        }

        .hero-stats {
          display: flex;
          gap: 25px;
          flex-wrap: wrap;
          margin-top: 27px;
        }

        .hero-stat {
          display: flex;
          align-items: center;
          gap: 8px;
          color: var(--text-secondary);
          font-size: 11px;
        }

        .hero-stat svg {
          color: var(--primary);
        }

        .search-box {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-top: 28px;
          padding: 5px 17px;
          min-height: 58px;
          border: 1px solid var(--border-strong);
          border-radius: 15px;
          background: var(--surface);
        }

        .search-box svg {
          flex-shrink: 0;
          color: var(--text-muted);
        }

        .search-box input {
          flex: 1;
          min-width: 0;
          border: none;
          outline: none;
          background: transparent;
          color: var(--text-primary);
          font: inherit;
          font-size: 12px;
        }

        .search-box input::placeholder {
          color: var(--text-muted);
        }

        .content-layout {
          display: grid;
          grid-template-columns: 225px 1fr;
          gap: 27px;
          margin-top: 35px;
          align-items: start;
        }

        .sidebar {
          position: sticky;
          top: 20px;
          padding: 18px;
          border: 1px solid var(--border);
          border-radius: 17px;
          background: var(--surface);
        }

        .sidebar h3 {
          margin: 3px 0 15px;
          font-size: 11px;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .category {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 11px;
          padding: 12px 10px;
          margin: 3px 0;
          border: 0;
          border-radius: 10px;
          background: transparent;
          color: var(--text-secondary);
          text-align: left;
          font: inherit;
          font-size: 11px;
          cursor: pointer;
          transition: .2s;
        }

        .category:hover,
        .category.active {
          background: var(--primary-soft);
          color: var(--primary);
        }

        .category-count {
          margin-left: auto;
          font-size: 10px;
          opacity: .7;
        }

        .section-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 18px;
        }

        .section-heading h2 {
          font-size: 19px;
          letter-spacing: -.5px;
        }

        .section-heading p {
          margin-top: 5px;
          color: var(--text-muted);
          font-size: 11px;
        }

        .result-count {
          color: var(--text-muted);
          font-size: 10px;
        }

        .article-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 15px;
        }

        .article-card {
          position: relative;
          min-height: 205px;
          padding: 19px;
          border: 1px solid var(--border);
          border-radius: 16px;
          background: var(--surface);
          text-align: left;
          cursor: pointer;
          transition: transform .2s, border-color .2s;
        }

        .article-card:hover {
          transform: translateY(-3px);
          border-color: var(--primary);
        }

        .article-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
        }

        .article-category {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 7px 9px;
          border-radius: 8px;
          background: var(--primary-soft);
          color: var(--primary);
          font-size: 9px;
          font-weight: 700;
        }

        .article-card h3 {
          margin-top: 19px;
          font-size: 15px;
          line-height: 1.4;
        }

        .article-card p {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
          margin-top: 9px;
          color: var(--text-secondary);
          font-size: 11px;
          line-height: 1.8;
        }

        .article-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: 17px;
          color: var(--text-muted);
          font-size: 9px;
        }

        .article-footer span {
          display: flex;
          align-items: center;
          gap: 5px;
        }

        .detail {
          margin-bottom: 25px;
          padding: 27px;
          border: 1px solid var(--border);
          border-radius: 19px;
          background: var(--surface);
        }

        .detail-back {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          margin-bottom: 23px;
          padding: 0;
          border: 0;
          background: transparent;
          color: var(--primary);
          font: inherit;
          font-size: 11px;
          cursor: pointer;
        }

        .detail h2 {
          margin-top: 17px;
          font-size: clamp(24px, 4vw, 34px);
          letter-spacing: -1px;
        }

        .detail-summary {
          margin-top: 12px;
          color: var(--text-secondary);
          font-size: 13px;
          line-height: 1.9;
        }

        .detail-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 9px;
          margin-top: 19px;
        }

        .meta-pill {
          padding: 8px 11px;
          border: 1px solid var(--border);
          border-radius: 9px;
          color: var(--text-secondary);
          font-size: 10px;
        }

        .detail-section {
          padding: 21px 0;
          border-top: 1px solid var(--border);
        }

        .detail-section:first-of-type {
          margin-top: 24px;
        }

        .detail-section h3 {
          display: flex;
          align-items: center;
          gap: 9px;
          margin-bottom: 12px;
          font-size: 13px;
        }

        .detail-section h3 svg {
          color: var(--primary);
        }

        .detail-section p {
          color: var(--text-secondary);
          font-size: 12px;
          line-height: 1.9;
          white-space: pre-wrap;
        }

        .list-items {
          display: flex;
          flex-wrap: wrap;
          gap: 9px;
        }

        .list-item {
          padding: 9px 12px;
          border: 1px solid var(--border);
          border-radius: 9px;
          color: var(--text-secondary);
          font-size: 10px;
        }

        .safety-note {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          padding: 17px;
          margin-top: 18px;
          border: 1px solid rgba(234,179,8,.2);
          border-radius: 13px;
          background: rgba(234,179,8,.06);
          color: var(--text-secondary);
          font-size: 11px;
          line-height: 1.8;
        }

        .safety-note svg {
          flex-shrink: 0;
          color: #eab308;
        }

        .empty,
        .loading,
        .error-box {
          padding: 55px 20px;
          border: 1px solid var(--border);
          border-radius: 16px;
          background: var(--surface);
          text-align: center;
        }

        .empty svg,
        .loading svg {
          margin: 0 auto 15px;
          color: var(--primary);
        }

        .empty h3 {
          font-size: 15px;
        }

        .empty p,
        .error-box p {
          margin-top: 8px;
          color: var(--text-muted);
          font-size: 11px;
          line-height: 1.8;
        }

        .error-box {
          color: #f87171;
          font-size: 12px;
        }

        .retry {
          margin-top: 15px;
          padding: 10px 17px;
          border: 1px solid var(--border);
          border-radius: 9px;
          background: var(--surface);
          color: var(--primary);
          cursor: pointer;
        }

        .bottom-note {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          margin-top: 30px;
          padding: 17px;
          border: 1px solid var(--border);
          border-radius: 13px;
          color: var(--text-muted);
          font-size: 10px;
          line-height: 1.8;
        }

        .bottom-note svg {
          flex-shrink: 0;
          color: var(--primary);
        }

        .footer {
          margin-top: 40px;
          padding: 22px 10px;
          border-top: 1px solid var(--border);
          color: var(--text-muted);
          text-align: center;
          font-size: 10px;
          line-height: 1.8;
        }

        @media(max-width: 760px) {
          .topbar {
            padding: 0 15px;
            height: 67px;
          }

          .verified {
            display: none;
          }

          .container {
            padding: 20px 14px;
          }

          .hero {
            padding: 27px 21px;
            border-radius: 19px;
          }

          .content-layout {
            grid-template-columns: 1fr;
            gap: 20px;
          }

          .sidebar {
            position: static;
            overflow-x: auto;
            white-space: nowrap;
            padding: 12px;
          }

          .sidebar h3 {
            margin: 5px 5px 10px;
          }

          .category {
            width: auto;
            display: inline-flex;
            margin-right: 5px;
            padding: 10px;
          }

          .category-count {
            display: none;
          }

          .article-grid {
            grid-template-columns: 1fr;
          }

          .article-card {
            min-height: 180px;
          }

          .detail {
            padding: 19px;
          }

          .hero-stats {
            gap: 13px;
          }
        }

        @media(max-width: 390px) {
          .brand-name {
            font-size: 12px;
          }

          .back {
            font-size: 10px;
          }

          .brand-icon {
            width: 35px;
            height: 35px;
          }
        }
      `}</style>

      <header className="topbar">
        <Link href="/" className="back">
          <ArrowLeft size={17} />
          Dashboard
        </Link>

        <div className="brand">
          <div className="brand-icon">
            <HeartPulse size={22} />
          </div>

          <div>
            <div className="brand-name">MedNexa AI</div>
            <div className="brand-sub">Medical Knowledge</div>
          </div>
        </div>

        <div className="verified">
          <ShieldCheck size={16} />
          Reviewed knowledge
        </div>
      </header>

      <div className="container">
        <section className="hero">
          <div className="eyebrow">
            <Sparkles size={14} />
            Your health knowledge centre
          </div>

          <h1>
            Understand your health.
            <br />
            Make informed decisions.
          </h1>

          <p>
            Explore medical conditions, symptoms, medicines,
            prevention and health education through a structured
            medical knowledge library.
          </p>

          <div className="hero-stats">
            <div className="hero-stat">
              <ShieldCheck size={15} />
              Approved information
            </div>

            <div className="hero-stat">
              <BookOpen size={15} />
              Medical topics
            </div>

            <div className="hero-stat">
              <HeartPulse size={15} />
              Health education
            </div>
          </div>
        </section>

        <div className="search-box">
          <Search size={19} />

          <input
            type="search"
            placeholder="Search diseases, symptoms, medicines or health topics..."
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setSelected(null);
            }}
          />

          {search && (
            <button
              onClick={() => setSearch("")}
              style={{
                border: 0,
                background: "transparent",
                color: "var(--text-muted)",
                cursor: "pointer",
              }}
              aria-label="Clear search"
            >
              <X size={17} />
            </button>
          )}
        </div>

        <div className="content-layout">
          <aside className="sidebar">
            <h3>Explore library</h3>

            {categories.map((category) => {
              const Icon = category.icon;

              const count =
                category.id === "all"
                                    ? articles.length
                  : articles.filter(
                      (item) => item.category === category.id
                    ).length;

              return (
                <button
                  key={category.id}
                  className={`category ${
                    activeCategory === category.id ? "active" : ""
                  }`}
                  onClick={() => {
                    setActiveCategory(category.id);
                    setSelected(null);
                  }}
                >
                  <Icon size={16} />
                  {category.label}
                  <span className="category-count">{count}</span>
                </button>
              );
            })}
          </aside>

          <section>
            {selected ? (
              <article className="detail">
                <button
                  className="detail-back"
                  onClick={closeArticle}
                >
                  <ArrowLeft size={15} />
                  Back to medical library
                </button>

                <div className="article-category">
                  <BookOpen size={13} />
                  {readable(selected.category)}
                </div>

                <h2>{selected.title}</h2>

                <p className="detail-summary">
                  {selected.summary ||
                    selected.description ||
                    "No summary has been provided for this topic."}
                </p>

                <div className="detail-meta">
                  {selected.body_system && (
                    <span className="meta-pill">
                      System: {readable(selected.body_system)}
                    </span>
                  )}

                  {selected.severity_level && (
                    <span
                      className="meta-pill"
                      style={{
                        color: severityColor(selected.severity_level),
                      }}
                    >
                      Severity: {readable(selected.severity_level)}
                    </span>
                  )}

                  {selected.urgency_level && (
                    <span className="meta-pill">
                      Urgency: {readable(selected.urgency_level)}
                    </span>
                  )}

                  {selected.evidence_level && (
                    <span className="meta-pill">
                      Evidence: {readable(selected.evidence_level)}
                    </span>
                  )}
                </div>

                {selected.description && (
                  <div className="detail-section">
                    <h3>
                      <Info size={17} />
                      About this topic
                    </h3>
                    <p>{selected.description}</p>
                  </div>
                )}

                {selected.causes && selected.causes.length > 0 && (
                  <div className="detail-section">
                    <h3>
                      <Activity size={17} />
                      Causes
                    </h3>
                    <div className="list-items">
                      {selected.causes.map((item, index) => (
                        <span className="list-item" key={index}>
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {selected.risk_factors &&
                  selected.risk_factors.length > 0 && (
                    <div className="detail-section">
                      <h3>
                        <AlertTriangle size={17} />
                        Risk factors
                      </h3>
                      <div className="list-items">
                        {selected.risk_factors.map((item, index) => (
                          <span className="list-item" key={index}>
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                {selected.symptoms &&
                  selected.symptoms.length > 0 && (
                    <div className="detail-section">
                      <h3>
                        <HeartPulse size={17} />
                        Common symptoms
                      </h3>
                      <div className="list-items">
                        {selected.symptoms.map((item, index) => (
                          <span className="list-item" key={index}>
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                {selected.warning_signs &&
                  selected.warning_signs.length > 0 && (
                    <div className="detail-section">
                      <h3>
                        <AlertTriangle size={17} />
                        Warning signs
                      </h3>
                      <div className="list-items">
                        {selected.warning_signs.map((item, index) => (
                          <span className="list-item" key={index}>
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                {selected.prevention &&
                  selected.prevention.length > 0 && (
                    <div className="detail-section">
                      <h3>
                        <ShieldCheck size={17} />
                        Prevention
                      </h3>
                      <div className="list-items">
                        {selected.prevention.map((item, index) => (
                          <span className="list-item" key={index}>
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                {selected.treatment_information && (
                  <div className="detail-section">
                    <h3>
                      <Stethoscope size={17} />
                      Treatment information
                    </h3>
                    <p>{selected.treatment_information}</p>
                  </div>
                )}

                {selected.medication_information && (
                  <div className="detail-section">
                    <h3>
                      <Pill size={17} />
                      Medicine information
                    </h3>
                    <p>{selected.medication_information}</p>
                  </div>
                )}

                {selected.possible_complications &&
                  selected.possible_complications.length > 0 && (
                    <div className="detail-section">
                      <h3>
                        <AlertTriangle size={17} />
                        Possible complications
                      </h3>
                      <div className="list-items">
                        {selected.possible_complications.map(
                          (item, index) => (
                            <span className="list-item" key={index}>
                              {item}
                            </span>
                          )
                        )}
                      </div>
                    </div>
                  )}

                {selected.category === "herbal_medicine" && (
                  <>
                    {selected.traditional_use && (
                      <div className="detail-section">
                        <h3>
                          <Leaf size={17} />
                          Traditional use
                        </h3>
                        <p>{selected.traditional_use}</p>
                      </div>
                    )}

                    {selected.dosage_uncertainty && (
                      <div className="detail-section">
                        <h3>
                          <Info size={17} />
                          Dosage uncertainty
                        </h3>
                        <p>{selected.dosage_uncertainty}</p>
                      </div>
                    )}
                  </>
                )}

                {selected.safety_information && (
                  <div className="detail-section">
                    <h3>
                      <ShieldCheck size={17} />
                      Safety information
                    </h3>
                    <p>{selected.safety_information}</p>
                  </div>
                )}

                {selected.drug_interactions && (
                  <div className="detail-section">
                    <h3>
                      <Pill size={17} />
                      Possible interactions
                    </h3>
                    <p>{selected.drug_interactions}</p>
                  </div>
                )}

                {selected.references &&
                  Array.isArray(selected.references) &&
                  selected.references.length > 0 && (
                    <div className="detail-section">
                      <h3>
                        <BookOpen size={17} />
                        References
                      </h3>

                      {selected.references.map(
                        (reference: any, index: number) => (
                          <p key={index}>
                            {typeof reference === "string"
                              ? reference
                              : reference.title ||
                                reference.url ||
                                JSON.stringify(reference)}
                          </p>
                        )
                      )}
                    </div>
                  )}

                <div className="safety-note">
                  <AlertTriangle size={19} />
                  <div>
                    This information is provided for health education.
                    It does not establish a diagnosis or replace
                    professional medical advice. Seek urgent medical
                    care for severe or emergency symptoms.
                  </div>
                </div>
              </article>
            ) : (
              <>
                <div className="section-heading">
                  <div>
                    <h2>
                      {activeCategory === "all"
                        ? "Explore medical knowledge"
                        : readable(activeCategory)}
                    </h2>

                    <p>
                      Browse approved and published health information.
                    </p>
                  </div>

                  <span className="result-count">
                    {filteredArticles.length} results
                  </span>
                </div>

                {loading ? (
                  <div className="loading">
                    <LoaderCircle size={27} />
                    <p>Loading medical knowledge...</p>
                  </div>
                ) : error ? (
                  <div className="error-box">
                    <AlertTriangle size={25} />
                    <p>{error}</p>
                    <p>
                      Check your Supabase connection and table
                      permissions.
                    </p>
                  </div>
                ) : filteredArticles.length === 0 ? (
                  <div className="empty">
                    <BookOpen size={32} />
                    <h3>No published articles found</h3>
                    <p>
                      There are currently no approved articles matching
                      this category or search.
                    </p>
                  </div>
                ) : (
                  <div className="article-grid">
                    {filteredArticles.map((article) => (
                      <button
                        className="article-card"
                        key={article.id}
                        onClick={() => openArticle(article)}
                      >
                        <div className="article-top">
                          <span className="article-category">
                            <BookOpen size={12} />
                            {readable(article.category)}
                          </span>

                          <ChevronRight
                            size={17}
                            color="var(--text-muted)"
                          />
                        </div>

                        <h3>{article.title}</h3>

                        <p>
                          {article.summary ||
                            article.description ||
                            "Explore this medical topic and learn more."}
                        </p>

                        <div className="article-footer">
                          <span>
                            <Activity size={12} />
                            {article.body_system
                              ? readable(article.body_system)
                              : "General health"}
                          </span>

                          <span>
                            Read topic
                            <ChevronRight size={12} />
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </>
            )}
          </section>
        </div>

        <div className="bottom-note">
          <ShieldCheck size={17} />
          <div>
            MedNexa AI displays only records marked as approved and
            published in its medical knowledge database. Medical
            information should be reviewed by qualified healthcare
            professionals and supported by reliable clinical sources.
          </div>
        </div>

        <footer className="footer">
          MedNexa AI · Intelligent Healthcare. Better Living.
          <br />
          Created by Ayanfe Innovation Labs Limited.
        </footer>
      </div>
    </main>
  );
                    }
            
