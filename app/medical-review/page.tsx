"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
Activity,
ArrowLeft,
BookOpen,
CheckCircle2,
Clock,
FileCheck2,
FileText,
LoaderCircle,
LogOut,
MessageSquare,
RefreshCw,
Search,
ShieldCheck,
XCircle,
AlertTriangle,
Eye,
Send,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type Article = {
id: string;
title: string;
slug: string;
category: string;
body_system: string | null;
summary: string | null;
description: string | null;
symptoms: string[] | null;
warning_signs: string[] | null;
treatment_information: string | null;
medication_information: string | null;
references: unknown;
review_status: string;
published: boolean;
created_at: string;
updated_at: string;
};

type Review = {
id: string;
decision: string;
review_notes: string | null;
created_at: string;
};

const statusLabels: Record<string, string> = {
draft: "Awaiting review",
under_review: "Changes requested",
approved: "Approved",
rejected: "Rejected",
};

function readable(value: string | null | undefined) {
if (!value) return "Not specified";

return value
.replace(/_/g, " ")
.replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function formatDate(value: string) {
return new Date(value).toLocaleDateString("en-NG", {
day: "numeric",
month: "short",
year: "numeric",
});
}

export default function MedicalReviewPage() {
const [articles, setArticles] = useState<Article[]>([]);
const [selected, setSelected] = useState<Article | null>(null);
const [reviews, setReviews] = useState<Review[]>([]);
const [notes, setNotes] = useState("");
const [search, setSearch] = useState("");
const [filter, setFilter] = useState("all");
const [loading, setLoading] = useState(true);
const [submitting, setSubmitting] = useState(false);
const [error, setError] = useState("");
const [notice, setNotice] = useState("");
const [authorized, setAuthorized] = useState(false);
const [checkingAccess, setCheckingAccess] = useState(true);

const supabase = createClient();

const loadArticles = useCallback(async () => {
setLoading(true);
setError("");

try {
  const { data, error: queryError } = await supabase
    .from("medical_knowledge")
    .select("*")
    .eq("published", false)
    .order("updated_at", { ascending: false })
    .limit(100);

  if (queryError) throw queryError;

  setArticles((data || []) as Article[]);

  if (selected) {
    const updated = (data || []).find(
      (item: Article) => item.id === selected.id
    );

    if (updated) setSelected(updated);
    else setSelected(null);
  }
} catch (err) {
  setError(
    err instanceof Error
      ? err.message
      : "Unable to load medical articles."
  );
} finally {
  setLoading(false);
}

}, [selected, supabase]);

const checkAccess = useCallback(async () => {
setCheckingAccess(true);
setError("");

try {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    setError("Please sign in to access the review centre.");
    setAuthorized(false);
    return;
  }

  const { data: roles, error: roleError } = await supabase
    .from("user_roles")
    .select("role")
    .eq("user_id", user.id);

  if (roleError) throw roleError;

  const allowed = (roles || []).some(
    (item: { role: string }) =>
      item.role === "admin" ||
      item.role === "medical_reviewer"
  );

  setAuthorized(allowed);

  if (!allowed) {
    setError(
      "Your account does not have medical reviewer or administrator permission."
    );
  }
} catch (err) {
  setAuthorized(false);
  setError(
    err instanceof Error
      ? err.message
      : "Unable to verify your permissions."
  );
} finally {
  setCheckingAccess(false);
}

}, [supabase]);

useEffect(() => {
checkAccess();
}, [checkAccess]);

useEffect(() => {
if (authorized) loadArticles();
}, [authorized, loadArticles]);

async function openArticle(article: Article) {
setSelected(article);
setNotes("");
setNotice("");
setError("");

const { data, error: reviewError } = await supabase
  .from("medical_knowledge_reviews")
  .select("id, decision, review_notes, created_at")
  .eq("article_id", article.id)
  .order("created_at", { ascending: false });

if (reviewError) {
  setError("Unable to load this article's review history.");
  setReviews([]);
  return;
}

setReviews((data || []) as Review[]);

}

async function submitReview(decision: string) {
if (!selected) return;

if (decision !== "approved" && !notes.trim()) {
  setError("Please provide review notes for this decision.");
  return;
}

if (
  decision === "approved" &&
  !window.confirm(
    "Confirm that this article has undergone appropriate qualified clinical review?"
  )
) {
  return;
}

setSubmitting(true);
setError("");
setNotice("");

try {
  const { error: rpcError } = await supabase.rpc(
    "submit_medical_knowledge_review",
    {
      p_article_id: selected.id,
      p_decision: decision,
      p_review_notes: notes.trim() || null,
    }
  );

  if (rpcError) throw rpcError;

  const message =
    decision === "approved"
      ? "Article marked as approved. It remains unpublished until an administrator publishes it."
      : decision === "rejected"
        ? "Article rejected. Your review has been recorded."
        : "Changes requested. Your review has been recorded.";

  setNotice(message);
  setNotes("");
  setSelected(null);
  setReviews([]);
  await loadArticles();
} catch (err) {
  setError(
    err instanceof Error
      ? err.message
      : "Unable to submit your review."
  );
} finally {
  setSubmitting(false);
}

}

async function signOut() {
await supabase.auth.signOut();
window.location.href = "/login";
}

const filteredArticles = articles.filter((article) => {
const term = search.toLowerCase().trim();

const matchesSearch =
  !term ||
  article.title.toLowerCase().includes(term) ||
  (article.summary || "").toLowerCase().includes(term) ||
  (article.body_system || "").toLowerCase().includes(term);

const matchesFilter =
  filter === "all" || article.review_status === filter;

return matchesSearch && matchesFilter;

});

const countStatus = (status: string) =>
articles.filter((article) => article.review_status === status).length;

return (
<main className="review-shell">
<style jsx>{`
.review-shell {
min-height: 100vh;
background: #07191f;
color: #edf8f6;
font-family: Arial, sans-serif;
}

    .topbar {
      height: 76px;
      padding: 0 5%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid rgba(255,255,255,.08);
      background: #0a2027;
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 12px;
      font-size: 17px;
      font-weight: 800;
    }

    .brand-icon {
      width: 42px;
      height: 42px;
      border-radius: 13px;
      display: grid;
      place-items: center;
      color: #55ddc0;
      background: rgba(85,221,192,.12);
    }

    .brand small {
      display: block;
      color: #78949a;
      font-size: 9px;
      letter-spacing: .13em;
      margin-top: 4px;
    }

    .top-actions {
      display: flex;
      align-items: center;
      gap: 18px;
    }

    .top-link, .logout {
      display: flex;
      align-items: center;
      gap: 8px;
      color: #a9c0c3;
      font-size: 12px;
      text-decoration: none;
      background: transparent;
      border: 0;
      cursor: pointer;
    }

    .workspace {
      max-width: 1450px;
      margin: auto;
      padding: 42px 5%;
    }

    .heading {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      gap: 20px;
      margin-bottom: 30px;
    }

    .eyebrow {
      color: #55ddc0;
      font-size: 10px;
      font-weight: 800;
      letter-spacing: .17em;
    }

    h1 {
      font-size: clamp(28px, 4vw, 42px);
      margin: 12px 0;
      letter-spacing: -.04em;
    }

    .subtitle {
      color: #91a9ad;
      font-size: 13px;
      line-height: 1.7;
      max-width: 600px;
    }

    .refresh {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 12px 16px;
      border: 1px solid rgba(85,221,192,.25);
      border-radius: 12px;
      background: rgba(85,221,192,.08);
      color: #55ddc0;
      cursor: pointer;
      font-size: 12px;
    }

    .stats {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 15px;
      margin-bottom: 28px;
    }

    .stat {
      padding: 21px;
      border: 1px solid rgba(255,255,255,.08);
      background: #0d252d;
      border-radius: 17px;
    }

    .stat-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      color: #91a9ad;
      font-size: 11px;
    }

    .stat-icon {
      width: 35px;
      height: 35px;
      display: grid;
      place-items: center;
      border-radius: 11px;
      color: #55ddc0;
      background: rgba(85,221,192,.1);
    }

    .stat strong {
      display: block;
      font-size: 29px;
      margin-top: 16px;
    }

    .stat small {
      display: block;
      margin-top: 6px;
      color: #718d93;
      font-size: 10px;
    }

    .content-grid {
      display: grid;
      grid-template-columns: minmax(300px, .9fr) minmax(0, 1.4fr);
      gap: 20px;
      align-items: start;
    }

    .panel {
      border: 1px solid rgba(255,255,255,.08);
      background: #0b222a;
      border-radius: 19px;
      overflow: hidden;
    }

    .panel-header {
      padding: 21px;
      border-bottom: 1px solid rgba(255,255,255,.07);
    }

    .panel-header h2 {
      font-size: 16px;
      margin: 0 0 7px;
    }

    .panel-header p {
      font-size: 11px;
      color: #819ba0;
      margin: 0;
      line-height: 1.6;
    }

    .search-box {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-top: 17px;
      padding: 12px;
      border-radius: 11px;
      border: 1px solid rgba(255,255,255,.09);
      background: #07191f;
      color: #78949a;
    }

    .search-box input {
      width: 100%;
      border: 0;
      outline: 0;
      background: transparent;
      color: white;
      font-size: 12px;
    }

    .filters {
      display: flex;
      gap: 7px;
      overflow-x: auto;
      padding: 15px 20px 5px;
    }

    .filter {
      flex-shrink: 0;
      padding: 8px 11px;
      border-radius: 9px;
      border: 1px solid rgba(255,255,255,.08);
      color: #91a9ad;
      background: transparent;
      font-size: 10px;
      cursor: pointer;
    }

    .filter.active {
      background: rgba(85,221,192,.12);
      border-color: rgba(85,221,192,.3);
      color: #55ddc0;
    }

    .article-list {
      padding: 12px;
      max-height: 650px;
      overflow-y: auto;
    }

    .article-item {
      width: 100%;
      text-align: left;
      display: block;
      padding: 16px;
      margin-bottom: 8px;
      border: 1px solid transparent;
      border-radius: 13px;
      background: rgba(255,255,255,.025);
      color: white;
      cursor: pointer;
    }

    .article-item:hover, .article-item.selected {
      border-color: rgba(85,221,192,.35);
      background: rgba(85,221,192,.07);
    }

    .article-item strong {
      display: block;
      font-size: 12px;
      line-height: 1.5;
    }

    .article-meta {
      display: flex;
      justify-content: space-between;
      gap: 10px;
      margin-top: 11px;
      color: #819ba0;
      font-size: 10px;
    }

    .badge {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 6px 9px;
      border-radius: 20px;
      color: #e9c77d;
      background: rgba(233,199,125,.1);
      font-size: 9px;
    }

    .badge.approved {
      color: #55ddc0;
      background: rgba(85,221,192,.1);
    }

    .badge.rejected {
      color: #ff9292;
      background: rgba(255,100,100,.1);
    }

    .detail {
      padding: 24px;
    }

    .empty {
      min-height: 350px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      text-align: center;
      padding: 30px;
      color: #78949a;
    }

    .empty-icon {
      width: 64px;
      height: 64px;
      display: grid;
      place-items: center;
      border-radius: 20px;
      background: rgba(85,221,192,.09);
      color: #55ddc0;
      margin-bottom: 18px;
    }

    .empty h3 {
      color: #e8f5f3;
      font-size: 17px;
      margin: 0 0 9px;
    }

    .empty p {
      font-size: 12px;
      line-height: 1.7;
      max-width: 330px;
    }

    .detail-title {
      font-size: 25px;
      line-height: 1.35;
      margin: 15px 0;
    }

    .detail-section {
      padding: 19px 0;
      border-bottom: 1px solid rgba(255,255,255,.07);
    }

    .detail-section h3 {
      display: flex;
      align-items: center;
      gap: 9px;
      font-size: 12px;
      margin: 0 0 12px;
      color: #55ddc0;
    }

    .detail-section p {
      color: #a7bec1;
      font-size: 12px;
      line-height: 1.8;
      white-space: pre-wrap;
    }

    .detail-section ul {
      padding-left: 18px;
      margin: 0;
      color: #a7bec1;
      font-size: 12px;
      line-height: 1.9;
    }

    .review-box {
      margin-top: 24px;
      padding: 20px;
      border: 1px solid rgba(85,221,192,.17);
      border-radius: 15px;
      background: rgba(85,221,192,.045);
    }

    .review-box h3 {
      display: flex;
      align-items: center;
      gap: 9px;
      font-size: 14px;
      margin: 0 0 8px;
    }

    .review-box p {
      color: #819ba0;
      font-size: 11px;
      line-height: 1.7;
    }

    textarea {
      width: 100%;
      min-height: 105px;
      resize: vertical;
      margin-top: 12px;
      padding: 13px;
      border: 1px solid rgba(255,255,255,.1);
      border-radius: 11px;
      outline: 0;
      color: white;
      background: #07191f;
      font: inherit;
      font-size: 12px;
    }

    textarea:focus {
      border-color: #55ddc0;
    }

    .review-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 9px;
      margin-top: 13px;
    }

    .action {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 7px;
      padding: 11px 14px;
      border: 0;
      border-radius: 10px;
      font-size: 11px;
      font-weight: 700;
      cursor: pointer;
    }

    .action:disabled {
      opacity: .5;
      cursor: not-allowed;
    }

    .approve {
      color: #06251e;
      background: #55ddc0;
    }

    .changes {
      color: #f3d18a;
      background: rgba(243,209,138,.12);
      border: 1px solid rgba(243,209,138,.2);
    }

    .reject {
      color: #ffaaaa;
      background: rgba(255,100,100,.1);
      border: 1px solid rgba(255,100,100,.2);
    }

    .history {
      margin-top: 23px;
    }

    .history-item {
      padding: 12px;
      margin-top: 9px;
      border-radius: 10px;
      background: rgba(255,255,255,.035);
      font-size: 11px;
      color: #a7bec1;
      line-height: 1.7;
    }

    .history-item strong {
      color: #55ddc0;
    }

    .message {
      padding: 13px;
      margin-bottom: 15px;
      border-radius: 11px;
      font-size: 12px;
      line-height: 1.6;
    }

    .error {
      color: #ffaaaa;
      background: rgba(255,100,100,.1);
      border: 1px solid rgba(255,100,100,.2);
    }

    .success {
      color: #55ddc0;
      background: rgba(85,221,192,.1);
      border: 1px solid rgba(85,221,192,.2);
    }

    .loading {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      padding: 45px 15px;
      color: #819ba0;
      font-size: 12px;
    }

    .footer {
      padding: 28px 5%;
      text-align: center;
      color: #627d83;
      font-size: 10px;
      border-top: 1px solid rgba(255,255,255,.06);
    }

    @media (max-width: 900px) {
      .content-grid {
        grid-template-columns: 1fr;
      }

      .article-list {
        max-height: 400px;
      }
    }

    @media (max-width: 650px) {
      .topbar {
        padding: 0 18px;
        height: 66px;
      }

      .brand {
        font-size: 14px;
      }

      .top-link {
        display: none;
      }

      .workspace {
        padding: 30px 16px;
      }

      .heading {
        align-items: flex-start;
        flex-direction: column;
      }

      .stats {
        grid-template-columns: repeat(2, 1fr);
        gap: 10px;
      }

      .stat {
        padding: 15px;
      }

      .stat strong {
        font-size: 24px;
      }

      .detail {
        padding: 17px;
      }

      .detail-title {
        font-size: 21px;
      }

      .review-actions {
        flex-direction: column;
      }

      .action {
        width: 100%;
      }
    }
  `}</style>

  <header className="topbar">
    <div className="brand">
      <span className="brand-icon">
        <Activity size={22} />
      </span>
      <span>
        MedNexa Review
        <small>CLINICAL KNOWLEDGE WORKSPACE</small>
      </span>
    </div>

    <div className="top-actions">
      <Link href="/" className="top-link">
        <ArrowLeft size={16} />
        Dashboard
      </Link>

      <button className="logout" onClick={signOut}>
        <LogOut size={16} />
        Sign out
      </button>
    </div>
  </header>

  <div className="workspace">
    <section className="heading">
      <div>
        <span className="eyebrow">
          MEDICAL QUALITY & GOVERNANCE
        </span>
        <h1>Medical Review Centre</h1>
        <p className="subtitle">
          Review medical knowledge submissions, record
          clinical feedback and help maintain the quality
          of the MedNexa knowledge library.
        </p>
      </div>

      <button
        className="refresh"
        onClick={loadArticles}
        disabled={!authorized || loading}
      >
        <RefreshCw size={15} />
        Refresh workspace
      </button>
    </section>

    {notice && (
      <div className="message success">{notice}</div>
    )}

    {error && (
      <div className="message error" role="alert">
        {error}
      </div>
    )}

    {checkingAccess ? (
      <div className="loading">
        <LoaderCircle size={19} />
        Verifying reviewer permissions...
      </div>
    ) : !authorized ? (
      <div className="panel empty">
        <div className="empty-icon">
          <ShieldCheck size={30} />
        </div>
        <h3>Restricted workspace</h3>
        <p>
          This area is reserved for authorised MedNexa
          administrators and medical reviewers. Ask an
          administrator to assign the correct role.
        </p>
        <Link href="/" className="refresh">
          Return to dashboard
        </Link>
      </div>
    ) : (
      <>
        <section className="stats">
          <div className="stat">
            <div className="stat-top">
              Total unpublished
              <span className="stat-icon">
                <FileText size={17} />
              </span>
            </div>
            <strong>{articles.length}</strong>
            <small>Articles in the review workspace</small>
          </div>

          <div className="stat">
            <div className="stat-top">
              Awaiting review
              <span className="stat-icon">
                <Clock size={17} />
              </span>
            </div>
            <strong>{countStatus("draft")}</strong>
            <small>Draft submissions</small>
          </div>

          <div className="stat">
            <div className="stat-top">
              Approved
              <span className="stat-icon">
                <CheckCircle2 size={17} />
              </span>
            </div>
            <strong>{countStatus("approved")}</strong>
            <small>Not yet published</small>
          </div>

          <div className="stat">
            <div className="stat-top">
              Changes requested
              <span className="stat-icon">
                <MessageSquare size={17} />
              </span>
                  </div>
            <strong>{countStatus("under_review")}</strong>
            <small>Requires further work</small>
          </div>
        </section>

        <section className="content-grid">
          <div className="panel">
            <div className="panel-header">
              <h2>Knowledge submissions</h2>
              <p>
                Select an article to inspect its medical
                information and review history.
              </p>

              <div className="search-box">
                <Search size={17} />
                <input
                  value={search}
                  onChange={(event) =>
                    setSearch(event.target.value)
                  }
                  placeholder="Search medical articles..."
                />
              </div>
            </div>

            <div className="filters">
              {[
                ["all", "All"],
                ["draft", "Pending"],
                ["under_review", "Changes"],
                ["approved", "Approved"],
                ["rejected", "Rejected"],
              ].map(([value, label]) => (
                <button
                  key={value}
                  className={`filter ${
                    filter === value ? "active" : ""
                  }`}
                  onClick={() => setFilter(value)}
                >
                  {label}
                </button>
              ))}
            </div>

            {loading ? (
              <div className="loading">
                <LoaderCircle size={19} />
                Loading submissions...
              </div>
            ) : filteredArticles.length === 0 ? (
              <div className="empty">
                <div className="empty-icon">
                  <BookOpen size={28} />
                </div>
                <h3>No articles found</h3>
                <p>
                  There are no submissions matching
                  your current search or filter.
                </p>
              </div>
            ) : (
              <div className="article-list">
                {filteredArticles.map((article) => (
                  <button
                    key={article.id}
                    className={`article-item ${
                      selected?.id === article.id
                        ? "selected"
                        : ""
                    }`}
                    onClick={() => openArticle(article)}
                  >
                    <strong>{article.title}</strong>

                    <div className="article-meta">
                      <span>
                        {readable(article.body_system)}
                      </span>

                      <span
                        className={`badge ${
                          article.review_status === "approved"
                            ? "approved"
                            : article.review_status === "rejected"
                              ? "rejected"
                              : ""
                        }`}
                      >
                        {statusLabels[article.review_status] ||
                          readable(article.review_status)}
                      </span>
                    </div>

                    <div className="article-meta">
                      <span>
                        {readable(article.category)}
                      </span>
                      <span>
                        {formatDate(article.updated_at)}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="panel">
            {selected ? (
              <div className="detail">
                <span className="eyebrow">
                  ARTICLE INSPECTION
                </span>

                <h2 className="detail-title">
                  {selected.title}
                </h2>

                <div className="article-meta">
                  <span>
                    {readable(selected.category)} ·{" "}
                    {readable(selected.body_system)}
                  </span>
                  <span className="badge">
                    {statusLabels[selected.review_status] ||
                      readable(selected.review_status)}
                  </span>
                </div>

                <div className="detail-section">
                  <h3>
                    <Eye size={16} />
                    Medical summary
                  </h3>
                  <p>
                    {selected.summary ||
                      "No summary supplied."}
                  </p>
                </div>

                <div className="detail-section">
                  <h3>
                    <FileText size={16} />
                    Description
                  </h3>
                  <p>
                    {selected.description ||
                      "No description supplied."}
                  </p>
                </div>

                <div className="detail-section">
                  <h3>
                    <Activity size={16} />
                    Symptoms
                  </h3>
                  {selected.symptoms?.length ? (
                    <ul>
                      {selected.symptoms.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  ) : (
                    <p>No symptoms supplied.</p>
                  )}
                </div>

                <div className="detail-section">
                  <h3>
                    <AlertTriangle size={16} />
                    Warning signs
                  </h3>
                  {selected.warning_signs?.length ? (
                    <ul>
                      {selected.warning_signs.map(
                        (item, index) => (
                          <li key={index}>{item}</li>
                        )
                      )}
                    </ul>
                  ) : (
                    <p>No warning signs supplied.</p>
                  )}
                </div>

                <div className="detail-section">
                  <h3>
                    <ShieldCheck size={16} />
                    Treatment information
                  </h3>
                  <p>
                    {selected.treatment_information ||
                      "No treatment information supplied."}
                  </p>
                </div>

                <div className="detail-section">
                  <h3>
                    <FileCheck2 size={16} />
                    Medication information
                  </h3>
                  <p>
                    {selected.medication_information ||
                      "No medication information supplied."}
                  </p>
                </div>

                <div className="detail-section">
                  <h3>
                    <BookOpen size={16} />
                    References
                  </h3>
                  <pre
                    style={{
                      whiteSpace: "pre-wrap",
                      overflowWrap: "anywhere",
                      color: "#a7bec1",
                      fontSize: 11,
                    }}
                  >
                    {JSON.stringify(
                      selected.references || [],
                      null,
                      2
                    )}
                  </pre>
                </div>

                <div className="review-box">
                  <h3>
                    <ShieldCheck size={18} />
                    Submit review decision
                  </h3>

                  <p>
                    Record your professional assessment.
                    Approval does not publish the article.
                    An administrator controls publication.
                  </p>

                  <textarea
                    value={notes}
                    onChange={(event) =>
                      setNotes(event.target.value)
                    }
                    placeholder="Enter review notes, evidence concerns, corrections or clinical feedback..."
                  />

                  <div className="review-actions">
                    <button
                      className="action approve"
                      disabled={submitting}
                      onClick={() =>
                        submitReview("approved")
                      }
                    >
                      {submitting ? (
                        <LoaderCircle size={15} />
                      ) : (
                        <CheckCircle2 size={15} />
                      )}
                      Approve article
                    </button>

                    <button
                      className="action changes"
                      disabled={submitting}
                      onClick={() =>
                        submitReview("changes_requested")
                      }
                    >
                      <Send size={15} />
                      Request changes
                    </button>

                    <button
                      className="action reject"
                      disabled={submitting}
                      onClick={() =>
                        submitReview("rejected")
                      }
                    >
                      <XCircle size={15} />
                      Reject article
                    </button>
                  </div>
                </div>

                <div className="history">
                  <h3>
                    <Clock size={16} />
                    Review history
                  </h3>

                  {reviews.length === 0 ? (
                    <p className="subtitle">
                      No review decisions have been recorded.
                    </p>
                  ) : (
                    reviews.map((review) => (
                      <div
                        className="history-item"
                        key={review.id}
                      >
                        <strong>
                          {readable(review.decision)}
                        </strong>
                        <br />
                        {review.review_notes ||
                          "No additional notes."}
                        <br />
                        {formatDate(review.created_at)}
                      </div>
                    ))
                  )}
                </div>
              </div>
            ) : (
              <div className="empty">
                <div className="empty-icon">
                  <FileCheck2 size={29} />
                </div>
                <h3>Select an article</h3>
                <p>
                  Choose a medical knowledge submission
                  from the left panel to inspect its
                  contents and record your review.
                </p>
              </div>
            )}
          </div>
        </section>
      </>
    )}
  </div>

  <footer className="footer">
    MedNexa AI · Intelligent Healthcare. Better Living.
    <br />
    Created by Ayanfe Innovation Labs Limited.
  </footer>
</main>
); }
