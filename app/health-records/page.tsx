"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import {
  Activity,
  ArrowLeft,
  Plus,
  Search,
  FileText,
  CalendarDays,
  Building2,
  UserRound,
  Trash2,
  Pencil,
  X,
  Save,
  LoaderCircle,
  ShieldCheck,
  ClipboardList,
  AlertCircle,
} from "lucide-react";

type RecordType =
  | "medical_history"
  | "diagnosis"
  | "laboratory_result"
  | "prescription"
  | "allergy"
  | "vaccination"
  | "surgery"
  | "hospital_visit"
  | "imaging"
  | "other";

type MedicalRecord = {
  id: string;
  user_id: string;
  record_type: RecordType;
  title: string;
  description: string | null;
  record_date: string | null;
  healthcare_provider: string | null;
  facility_name: string | null;
  created_at: string;
};

const recordTypes: { value: RecordType; label: string }[] = [
  { value: "medical_history", label: "Medical History" },
  { value: "diagnosis", label: "Diagnosis" },
  { value: "laboratory_result", label: "Laboratory Result" },
  { value: "prescription", label: "Prescription" },
  { value: "allergy", label: "Allergy" },
  { value: "vaccination", label: "Vaccination" },
  { value: "surgery", label: "Surgery" },
  { value: "hospital_visit", label: "Hospital Visit" },
  { value: "imaging", label: "Medical Imaging" },
  { value: "other", label: "Other" },
];

const emptyForm = {
  record_type: "medical_history" as RecordType,
  title: "",
  description: "",
  record_date: "",
  healthcare_provider: "",
  facility_name: "",
};

function formatType(type: string) {
  return (
    recordTypes.find((item) => item.value === type)?.label ||
    "Other"
  );
}

export default function HealthRecordsPage() {
  const [records, setRecords] = useState<MedicalRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);

  const supabase = createClient();

  async function loadRecords() {
    setLoading(true);
    setError("");

    try {
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError || !user) {
        window.location.href = "/login";
        return;
      }

      const { data, error: queryError } = await supabase
        .from("medical_records")
        .select("*")
        .eq("user_id", user.id)
        .order("record_date", { ascending: false });

      if (queryError) throw queryError;

      setRecords((data || []) as MedicalRecord[]);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load your medical records."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadRecords();
  }, []);

  function openNewRecord() {
    setEditingId(null);
    setForm(emptyForm);
    setError("");
    setSuccess("");
    setModalOpen(true);
  }

  function openEditRecord(record: MedicalRecord) {
    setEditingId(record.id);

    setForm({
      record_type: record.record_type,
      title: record.title,
      description: record.description || "",
      record_date: record.record_date || "",
      healthcare_provider: record.healthcare_provider || "",
      facility_name: record.facility_name || "",
    });

    setError("");
    setSuccess("");
    setModalOpen(true);
  }

  function closeModal() {
    if (saving) return;
    setModalOpen(false);
    setEditingId(null);
    setForm(emptyForm);
  }

  async function saveRecord(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (!form.title.trim()) {
      setError("Please enter a record title.");
      return;
    }

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError || !user) {
        throw new Error("Your session has expired. Please log in again.");
      }

      const payload = {
        record_type: form.record_type,
        title: form.title.trim(),
        description: form.description.trim() || null,
        record_date: form.record_date || null,
        healthcare_provider:
          form.healthcare_provider.trim() || null,
        facility_name: form.facility_name.trim() || null,
      };

      if (editingId) {
        const { error: updateError } = await supabase
          .from("medical_records")
          .update(payload)
          .eq("id", editingId)
          .eq("user_id", user.id);

        if (updateError) throw updateError;

        setSuccess("Medical record updated successfully.");
      } else {
        const { error: insertError } = await supabase
          .from("medical_records")
          .insert({
            ...payload,
            user_id: user.id,
          });

        if (insertError) throw insertError;

        setSuccess("Medical record saved successfully.");
      }

      setModalOpen(false);
      setEditingId(null);
      setForm(emptyForm);

      await loadRecords();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to save this record."
      );
    } finally {
      setSaving(false);
    }
  }

  async function deleteRecord(id: string) {
    const confirmed = window.confirm(
      "Are you sure you want to permanently delete this medical record?"
    );

    if (!confirmed) return;

    setError("");
    setSuccess("");

    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        throw new Error("Please log in again.");
      }

      const { error: deleteError } = await supabase
        .from("medical_records")
        .delete()
        .eq("id", id)
        .eq("user_id", user.id);

      if (deleteError) throw deleteError;

      setRecords((current) =>
        current.filter((record) => record.id !== id)
      );

      setSuccess("Medical record deleted.");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to delete this record."
      );
    }
  }

  const filteredRecords = records.filter((record) => {
    const matchesFilter =
      filter === "all" || record.record_type === filter;

    const term = search.toLowerCase().trim();

    const matchesSearch =
      !term ||
      [
        record.title,
        record.description,
        record.facility_name,
        record.healthcare_provider,
        formatType(record.record_type),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(term);

    return matchesFilter && matchesSearch;
  });

  return (
    <main className="records-page">
      <style jsx>{`
        .records-page {
          min-height: 100vh;
          padding-bottom: 60px;
          background: var(--background);
          color: var(--text-primary);
        }

        .topbar {
          height: 75px;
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
          text-decoration: none;
          font-size: 12px;
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 10px;
          font-weight: 800;
          font-size: 15px;
        }

        .brand-icon {
          width: 39px;
          height: 39px;
          display: grid;
          place-items: center;
          border-radius: 12px;
          color: var(--primary);
          background: var(--primary-soft);
        }

        .container {
          max-width: 1150px;
          margin: auto;
          padding: 38px 24px;
        }

        .hero {
          padding: 35px;
          border: 1px solid var(--border);
          border-radius: 22px;
          background:
            radial-gradient(
              circle at 90% 10%,
              rgba(65, 210, 180, .12),
              transparent 40%
            ),
            var(--surface);
        }

        .eyebrow {
          display: flex;
          align-items: center;
          gap: 8px;
          color: var(--primary);
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1.4px;
          text-transform: uppercase;
        }

        h1 {
          margin-top: 17px;
          font-size: clamp(28px, 5vw, 43px);
          letter-spacing: -1.5px;
        }

        .hero p {
          max-width: 600px;
          margin-top: 12px;
          color: var(--text-secondary);
          font-size: 12px;
          line-height: 1.9;
        }

        .privacy {
          display: flex;
          align-items: center;
          gap: 7px;
          margin-top: 20px;
          color: var(--primary);
          font-size: 10px;
        }

        .toolbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          margin-top: 32px;
        }

        .toolbar h2 {
          font-size: 19px;
        }

        .toolbar p {
          margin-top: 5px;
          color: var(--text-muted);
          font-size: 10px;
        }

        button {
          cursor: pointer;
          font: inherit;
        }

        .primary-button {
          min-height: 44px;
          padding: 0 17px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          border: none;
          border-radius: 11px;
          background: var(--primary);
          color: #06251f;
          font-size: 11px;
          font-weight: 800;
        }

        .filters {
          display: grid;
          grid-template-columns: 1fr 220px;
          gap: 12px;
          margin: 22px 0;
        }

        .search-box,
        .filter-select {
          min-height: 48px;
          padding: 0 14px;
          display: flex;
          align-items: center;
          gap: 10px;
          border: 1px solid var(--border);
          border-radius: 11px;
          background: var(--surface);
          color: var(--text-secondary);
        }

        .search-box input,
        .filter-select select {
          width: 100%;
          border: none;
          outline: none;
          background: transparent;
          color: var(--text-primary);
          font: inherit;
          font-size: 11px;
        }

        .filter-select select {
          cursor: pointer;
        }

        .stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 13px;
          margin-bottom: 23px;
        }

        .stat {
          padding: 18px;
          border: 1px solid var(--border);
          border-radius: 14px;
          background: var(--surface);
        }

        .stat-label {
          color: var(--text-muted);
          font-size: 10px;
        }

        .stat-value {
          margin-top: 10px;
          font-size: 25px;
          font-weight: 800;
        }

        .record-list {
          display: grid;
          gap: 12px;
        }

        .record-card {
          padding: 19px;
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 15px;
          border: 1px solid var(--border);
          border-radius: 15px;
          background: var(--surface);
        }

        .record-main {
          display: flex;
          gap: 13px;
          min-width: 0;
        }

        .record-icon {
          width: 43px;
          height: 43px;
          flex-shrink: 0;
          display: grid;
          place-items: center;
          border-radius: 12px;
          background: var(--primary-soft);
          color: var(--primary);
        }

        .record-title {
          font-size: 13px;
          font-weight: 800;
          overflow-wrap: anywhere;
        }

        .record-type {
          display: inline-block;
          margin-top: 7px;
          padding: 5px 8px;
          border-radius: 6px;
          background: var(--primary-soft);
          color: var(--primary);
          font-size: 9px;
        }

        .record-description {
          margin-top: 10px;
          color: var(--text-secondary);
          font-size: 11px;
          line-height: 1.8;
          white-space: pre-wrap;
          overflow-wrap: anywhere;
        }

        .record-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 13px;
          margin-top: 12px;
          color: var(--text-muted);
          font-size: 9px;
        }

        .record-meta span {
          display: flex;
          align-items: center;
          gap: 5px;
        }

        .actions {
          display: flex;
          gap: 7px;
        }

        .icon-button {
          width: 35px;
          height: 35px;
          display: grid;
          place-items: center;
          border: 1px solid var(--border);
          border-radius: 9px;
          background: transparent;
          color: var(--text-secondary);
        }

        .delete-button {
          color: #ef7777;
        }

        .empty,
        .loading {
          padding: 55px 20px;
          text-align: center;
          border: 1px dashed var(--border-strong);
          border-radius: 16px;
          background: var(--surface);
        }

        .empty-icon {
          margin: auto;
          color: var(--primary);
        }

        .empty h3 {
          margin-top: 16px;
          font-size: 16px;
        }

        .empty p {
          margin: 9px auto 20px;
          max-width: 400px;
          color: var(--text-muted);
          font-size: 11px;
          line-height: 1.8;
        }

        .message {
          margin: 15px 0;
          padding: 12px;
          border-radius: 10px;
          font-size: 11px;
          overflow-wrap: anywhere;
        }

        .error {
          color: #ffaaaa;
          background: rgba(220, 70, 70, .1);
          border: 1px solid rgba(220, 70, 70, .25);
        }

        .success {
          color: var(--primary);
          background: var(--primary-soft);
          border: 1px solid var(--border);
        }

        .modal-backdrop {
          position: fixed;
          inset: 0;
          z-index: 100;
          padding: 18px;
          display: grid;
          place-items: center;
          overflow-y: auto;
          background: rgba(0, 0, 0, .72);
        }

        .modal {
          width: 100%;
          max-width: 540px;
          max-height: 92vh;
          overflow-y: auto;
          padding: 25px;
          border: 1px solid var(--border);
          border-radius: 19px;
          background: var(--surface);
        }

        .modal-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 22px;
        }

        .modal-heading h2 {
          font-size: 19px;
        }

        .form {
          display: grid;
          gap: 12px;
        }

        .form label {
          display: grid;
          gap: 7px;
          color: var(--text-secondary);
          font-size: 10px;
          font-weight: 700;
        }

        .form input,
        .form select,
        .form textarea {
          width: 100%;
          min-height: 44px;
          padding: 11px;
          border: 1px solid var(--border-strong);
          border-radius: 9px;
          outline: none;
          background: var(--background);
          color: var(--text-primary);
          font: inherit;
          font-size: 12px;
        }

        .form textarea {
          min-height: 100px;
          resize: vertical;
        }

        .form input:focus,
        .form select:focus,
        .form textarea:focus {
          border-color: var(--primary);
        }

        .form-actions {
          display: flex;
          gap: 10px;
          margin-top: 10px;
        }

        .cancel-button {
          min-height: 44px;
          padding: 0 16px;
          border: 1px solid var(--border);
          border-radius: 10px;
          background: transparent;
          color: var(--text-secondary);
          font-size: 11px;
        }

        .primary-button:disabled {
          opacity: .6;
          cursor: wait;
        }

        @media(max-width: 650px) {
          .container {
            padding: 22px 14px;
          }

          .hero {
            padding: 25px 20px;
          }

          .toolbar {
            align-items: flex-start;
          }

          .filters {
            grid-template-columns: 1fr;
          }

          .stats {
            gap: 8px;
          }

          .stat {
            padding: 13px;
          }

          .stat-value {
            font-size: 20px;
          }

          .record-card {
            padding: 14px;
          }

          .record-main {
            gap: 9px;
          }

          .actions {
            flex-direction: column;
          }

          .brand {
            font-size: 12px;
          }
        }
      `}</style>

      <header className="topbar">
        <Link href="/dashboard" className="back">
          <ArrowLeft size={17} />
          Dashboard
        </Link>

        <div className="brand">
          <div className="brand-icon">
            <Activity size={22} />
          </div>
          MedNexa AI
        </div>

        <ShieldCheck size={20} color="var(--primary)" />
      </header>

      <div className="container">
        <section className="hero">
          <div className="eyebrow">
            <ClipboardList size={15} />
            Personal Health Management
          </div>

          <h1>My Health Records</h1>

          <p>
            Your personal health history, organised in one
            secure place. Keep track of laboratory results,
            diagnoses, prescriptions, allergies and other
            important medical information.
          </p>

          <div className="privacy">
            <ShieldCheck size={15} />
            Your records are private to your account.
          </div>
        </section>

        <div className="toolbar">
          <div>
            <h2>Records overview</h2>
            <p>Manage your personal medical information.</p>
          </div>

          <button
            className="primary-button"
            onClick={openNewRecord}
          >
            <Plus size={17} />
            Add record
          </button>
        </div>

        <div className="stats">
          <div className="stat">
            <div className="stat-label">Total records</div>
            <div className="stat-value">{records.length}</div>
          </div>

          <div className="stat">
            <div className="stat-label">Record categories</div>
            <div className="stat-value">
              {new Set(records.map((r) => r.record_type)).size}
            </div>
          </div>

          <div className="stat">
            <div className="stat-label">Latest records</div>
            <div className="stat-value">
              {records.filter((r) => {
                if (!r.created_at) return false;
                const date = new Date(r.created_at);
                const now = new Date();
                return (
                  date.getMonth() === now.getMonth() &&
                  date.getFullYear() === now.getFullYear()
                );
              }).length}
            </div>
          </div>
        </div>

        {error && (
          <div className="message error">
            <AlertCircle
                             size={15}
              style={{
                verticalAlign: "middle",
                marginRight: 7,
              }}
            />
            {error}
          </div>
        )}

        {success && (
          <div className="message success">
            {success}
          </div>
        )}

        <div className="filters">
          <div className="search-box">
            <Search size={17} />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search medical records..."
            />
          </div>

          <div className="filter-select">
            <FileText size={16} />

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="all">All record types</option>

              {recordTypes.map((type) => (
                <option
                  key={type.value}
                  value={type.value}
                >
                  {type.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {loading ? (
          <div className="loading">
            <LoaderCircle
              size={27}
              className="spin"
              color="var(--primary)"
            />

            <p style={{ marginTop: 13, fontSize: 11 }}>
              Loading your health records...
            </p>
          </div>
        ) : filteredRecords.length === 0 ? (
          <div className="empty">
            <FileText
              size={39}
              className="empty-icon"
            />

            <h3>
              {records.length === 0
                ? "Your records space is ready"
                : "No matching records"}
            </h3>

            <p>
              {records.length === 0
                ? "You haven't added any medical records yet. Start by adding your first health record."
                : "Try another search term or select a different record category."}
            </p>

            {records.length === 0 && (
              <button
                className="primary-button"
                onClick={openNewRecord}
                style={{ margin: "auto" }}
              >
                <Plus size={16} />
                Add your first record
              </button>
            )}
          </div>
        ) : (
          <div className="record-list">
            {filteredRecords.map((record) => (
              <article
                key={record.id}
                className="record-card"
              >
                <div className="record-main">
                  <div className="record-icon">
                    <FileText size={21} />
                  </div>

                  <div style={{ minWidth: 0 }}>
                    <div className="record-title">
                      {record.title}
                    </div>

                    <span className="record-type">
                      {formatType(record.record_type)}
                    </span>

                    {record.description && (
                      <div className="record-description">
                        {record.description}
                      </div>
                    )}

                    <div className="record-meta">
                      {record.record_date && (
                        <span>
                          <CalendarDays size={12} />
                          {new Date(
                            record.record_date + "T00:00:00"
                          ).toLocaleDateString()}
                        </span>
                      )}

                      {record.facility_name && (
                        <span>
                          <Building2 size={12} />
                          {record.facility_name}
                        </span>
                      )}

                      {record.healthcare_provider && (
                        <span>
                          <UserRound size={12} />
                          {record.healthcare_provider}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="actions">
                  <button
                    className="icon-button"
                    onClick={() => openEditRecord(record)}
                    aria-label="Edit record"
                  >
                    <Pencil size={15} />
                  </button>

                  <button
                    className="icon-button delete-button"
                    onClick={() => deleteRecord(record.id)}
                    aria-label="Delete record"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {modalOpen && (
        <div className="modal-backdrop">
          <section className="modal">
            <div className="modal-heading">
              <h2>
                {editingId
                  ? "Edit health record"
                  : "Add health record"}
              </h2>

              <button
                className="icon-button"
                onClick={closeModal}
                aria-label="Close form"
              >
                <X size={17} />
              </button>
            </div>

            <form
              className="form"
              onSubmit={saveRecord}
            >
              <label>
                Record title *
                <input
                  value={form.title}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      title: e.target.value,
                    })
                  }
                  placeholder="e.g. Blood test results"
                  required
                  maxLength={150}
                />
              </label>

              <label>
                Record category *
                <select
                  value={form.record_type}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      record_type: e.target.value as RecordType,
                    })
                  }
                >
                  {recordTypes.map((type) => (
                    <option
                      key={type.value}
                      value={type.value}
                    >
                      {type.label}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Record date
                <input
                  type="date"
                  value={form.record_date}
                  max={new Date().toISOString().split("T")[0]}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      record_date: e.target.value,
                    })
                  }
                />
              </label>

              <label>
                Healthcare provider
                <input
                  value={form.healthcare_provider}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      healthcare_provider: e.target.value,
                    })
                  }
                  placeholder="Doctor or healthcare professional"
                  maxLength={150}
                />
              </label>

              <label>
                Hospital or facility
                <input
                  value={form.facility_name}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      facility_name: e.target.value,
                    })
                  }
                  placeholder="Hospital, laboratory or clinic"
                  maxLength={150}
                />
              </label>

              <label>
                Description and details
                <textarea
                  value={form.description}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      description: e.target.value,
                    })
                  }
                  placeholder="Enter relevant medical details..."
                  maxLength={5000}
                />
              </label>

              {error && (
                <div className="message error">
                  {error}
                </div>
              )}

              <div className="form-actions">
                <button
                  type="button"
                  className="cancel-button"
                  onClick={closeModal}
                  disabled={saving}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-button"
                  disabled={saving}
                >
                  {saving ? (
                    <LoaderCircle
                      size={16}
                      className="spin"
                    />
                  ) : (
                    <Save size={16} />
                  )}

                  {saving ? "Saving..." : "Save record"}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}

      <style jsx>{`
        .spin {
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </main>
  );
}
