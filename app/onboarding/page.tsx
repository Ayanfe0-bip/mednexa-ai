"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import {
  Activity,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Loader2,
  UserRound,
} from "lucide-react";

export default function OnboardingPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    full_name: "",
    phone_number: "",
    date_of_birth: "",
    gender: "",
    country: "Nigeria",
  });

  useEffect(() => {
    async function loadProfile() {
      try {
        const supabase = createClient();
        const { data: { user }, error: authError } =
          await supabase.auth.getUser();

        if (authError || !user) {
          router.replace("/login");
          return;
        }

        const { data } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", user.id)
          .maybeSingle();

        setForm({
          full_name:
            data?.full_name ||
            user.user_metadata?.full_name ||
            "",
          phone_number: data?.phone_number || "",
          date_of_birth: data?.date_of_birth || "",
          gender: data?.gender || "",
          country: data?.country || "Nigeria",
        });
      } catch {
        setError("Unable to load your profile. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    loadProfile();
  }, [router]);

  function updateField(
    field: keyof typeof form,
    value: string
  ) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();
    setError("");

    if (!form.full_name.trim()) {
      setError("Please enter your full name.");
      return;
    }

    setSaving(true);

    try {
      const supabase = createClient();
      const { data: { user }, error: authError } =
        await supabase.auth.getUser();

      if (authError || !user) {
        router.replace("/login");
        return;
      }

      const { error: updateError } = await supabase
        .from("profiles")
        .upsert({
          id: user.id,
          full_name: form.full_name.trim(),
          phone_number: form.phone_number.trim() || null,
          date_of_birth: form.date_of_birth || null,
          gender: form.gender || null,
          country: form.country.trim() || "Nigeria",
          onboarding_completed: true,
          updated_at: new Date().toISOString(),
        });

      if (updateError) {
        throw updateError;
      }

      router.replace("/");
    } catch (err: unknown) {
  const message =
    typeof err === "object" &&
    err !== null &&
    "message" in err
      ? String(err.message)
      : "Unknown profile-saving error.";

  console.error("MedNexa profile save error:", err);
  setError(message);
    }
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <main className="onboarding-loading">
        <Loader2 size={30} className="spin" />
        <p>Preparing your health profile...</p>
        <style jsx>{`
          .onboarding-loading {
            min-height: 100vh;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 14px;
            background: #07191f;
            color: #dcebea;
            font-family: Arial, sans-serif;
          }
          .spin {
            animation: spin 1s linear infinite;
            color: #50d8bd;
          }
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
      </main>
    );
  }

  return (
    <main className="onboarding">
      <section className="panel">
        <div className="brand">
          <div className="brand-icon">
            <Activity size={23} />
          </div>
          <span>MedNexa<span className="brand-ai"> AI</span></span>
        </div>

        <div className="intro">
          <div className="step">PERSONAL PROFILE · STEP 1 OF 1</div>
          <h1>Let's get to know you.</h1>
          <p>
            Set up your personal profile to begin your
            MedNexa AI healthcare experience.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <label htmlFor="full_name">Full name</label>
          <div className="input-wrap">
            <UserRound size={18} />
            <input
              id="full_name"
              type="text"
              placeholder="Enter your full name"
              value={form.full_name}
              onChange={(e) =>
                updateField("full_name", e.target.value)
              }
              required
            />
          </div>

          <label htmlFor="phone_number">Phone number</label>
          <input
            id="phone_number"
            type="tel"
            placeholder="+234..."
            value={form.phone_number}
            onChange={(e) =>
              updateField("phone_number", e.target.value)
            }
          />

          <label htmlFor="date_of_birth">Date of birth</label>
          <div className="input-wrap">
            <CalendarDays size={18} />
            <input
              id="date_of_birth"
              type="date"
              value={form.date_of_birth}
              max={new Date().toISOString().split("T")[0]}
              onChange={(e) =>
                updateField("date_of_birth", e.target.value)
              }
            />
          </div>

          <label htmlFor="gender">Gender</label>
          <select
            id="gender"
            value={form.gender}
            onChange={(e) =>
              updateField("gender", e.target.value)
            }
          >
            <option value="">Prefer not to say</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
            <option value="prefer_not_to_say">
              Prefer not to say
            </option>
          </select>

          <label htmlFor="country">Country</label>
          <input
            id="country"
            type="text"
            value={form.country}
            onChange={(e) =>
              updateField("country", e.target.value)
            }
          />

          {error && <div className="error">{error}</div>}

          <button type="submit" disabled={saving}>
            {saving ? (
              <>
                <Loader2 size={18} className="spin" />
                Saving profile...
              </>
            ) : (
              <>
                Complete profile
                <ArrowRight size={18} />
              </>
            )}
          </button>
        </form>

        <div className="privacy">
          <CheckCircle2 size={16} />
          Your profile information is private and protected.
        </div>

        <footer>
          Created by Ayanfe Innovation Labs Limited.
        </footer>
      </section>

      <style jsx>{`
        .onboarding {
          min-height: 100vh;
          padding: 40px 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          background:
            radial-gradient(circle at 15% 10%, #12463f 0, transparent 35%),
            radial-gradient(circle at 90% 90%, #123c46 0, transparent 35%),
            #07191f;
          color: #e9f5f2;
          font-family: Arial, sans-serif;
        }

        .panel {
          width: 100%;
          max-width: 510px;
          padding: 38px;
          border: 1px solid rgba(132, 190, 180, 0.17);
          border-radius: 24px;
          background: rgba(11, 34, 39, 0.94);
          box-shadow: 0 25px 80px rgba(0, 0, 0, 0.28);
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 11px;
          font-size: 21px;
          font-weight: 800;
          letter-spacing: -0.7px;
        }

        .brand-icon {
          width: 43px;
          height: 43px;
          display: grid;
          place-items: center;
          border-radius: 13px;
          color: #06241f;
          background: #65e0c3;
        }

        .brand-ai { color: #62ddbf; }

        .intro { margin: 38px 0 27px; }

        .step {
          color: #66d9bd;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1.5px;
        }

        h1 {
          margin: 13px 0 10px;
          font-size: clamp(27px, 6vw, 36px);
          letter-spacing: -1.4px;
        }

        .intro p {
          color: #9db5b2;
          font-size: 14px;
          line-height: 1.7;
        }

        form {
          display: flex;
          flex-direction: column;
          gap: 11px;
        }

        label {
          margin-top: 8px;
          color: #c4d8d4;
          font-size: 12px;
          font-weight: 700;
        }

        input, select {
          width: 100%;
          min-height: 49px;
          padding: 0 14px;
          border: 1px solid #29464a;
          border-radius: 11px;
          outline: none;
          background: #102c31;
          color: #eff9f6;
          font-size: 14px;
          box-sizing: border-box;
        }

        input:focus, select:focus {
          border-color: #58d7b9;
          box-shadow: 0 0 0 3px rgba(88, 215, 185, 0.1);
        }

        input::placeholder { color: #718b88; }

        .input-wrap {
          position: relative;
          display: flex;
          align-items: center;
        }

        .input-wrap :global(svg) {
          position: absolute;
          left: 14px;
          color: #76b8aa;
          pointer-events: none;
        }

        .input-wrap input { padding-left: 43px; }

        button {
          min-height: 52px;
          margin-top: 13px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          border: 0;
          border-radius: 12px;
          background: #62dfbf;
          color: #06251f;
          font-size: 14px;
          font-weight: 800;
          cursor: pointer;
        }

        button:disabled {
          opacity: 0.65;
          cursor: wait;
        }

        .error {
          padding: 12px;
          border: 1px solid #854b4b;
          border-radius: 9px;
          background: #482727;
          color: #ffc4c4;
          font-size: 12px;
          overflow-wrap: anywhere;
        }

        .privacy {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 8px;
          margin-top: 22px;
          color: #91aaa5;
          font-size: 11px;
        }

        .privacy :global(svg) { color: #65d9b9; }

        footer {
          margin-top: 28px;
          padding-top: 20px;
          border-top: 1px solid #254146;
          color: #6f8985;
          text-align: center;
          font-size: 10px;
        }

        .spin { animation: spin 1s linear infinite; }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        @media (max-width: 520px) {
          .onboarding { padding: 16px; }
          .panel { padding: 25px 20px; }
          .intro { margin-top: 30px; }
        }
      `}</style>
    </main>
  );
}
