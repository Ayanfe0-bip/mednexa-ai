"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Activity,
  ArrowLeft,
  LockKeyhole,
  Eye,
  EyeOff,
  ShieldCheck,
  LoaderCircle,
  CheckCircle2,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function ResetPasswordPage() {
  const router = useRouter();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleReset(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (password.length < 8) {
      setError("Your password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Your passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const supabase = createClient();

      const { data: { user }, error: userError } =
        await supabase.auth.getUser();

      if (userError || !user) {
        setError(
          "Your recovery session is invalid or has expired. Please request a new password recovery email."
        );
        return;
      }

      const { error: updateError } =
        await supabase.auth.updateUser({
          password,
        });

      if (updateError) {
        setError(updateError.message);
        return;
      }

      setSuccess(true);
    } catch {
      setError(
        "We couldn't update your password. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="reset-page">
      <div className="background-glow" />

      <header className="header">
        <Link href="/" className="brand">
          <span className="brand-icon">
            <Activity size={23} />
          </span>

          <span>
            <strong>MedNexa</strong>
            <small>INTELLIGENT HEALTHCARE</small>
          </span>
        </Link>

        <Link href="/login" className="back-link">
          <ArrowLeft size={16} />
          Back to sign in
        </Link>
      </header>

      <section className="reset-card">
        <div className="main-icon">
          {success ? (
            <CheckCircle2 size={29} />
          ) : (
            <LockKeyhole size={29} />
          )}
        </div>

        {success ? (
          <>
            <span className="eyebrow">PASSWORD UPDATED</span>

            <h1>You're all set!</h1>

            <p className="description">
              Your password has been successfully updated.
              You can now sign in using your new password.
            </p>

            <button
              type="button"
              className="primary-button"
              onClick={() => router.replace("/login")}
            >
              Continue to sign in
            </button>
          </>
        ) : (
          <>
            <span className="eyebrow">SECURE ACCOUNT RECOVERY</span>

            <h1>Create a new password</h1>

            <p className="description">
              Choose a strong password to protect your MedNexa account.
            </p>

            <form onSubmit={handleReset}>
              <label htmlFor="password">New password</label>

              <div className="input-wrap">
                <LockKeyhole size={19} />

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="At least 8 characters"
                  value={password}
                  onChange={(event) =>
                    setPassword(event.target.value)
                  }
                  autoComplete="new-password"
                  minLength={8}
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                >
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>

              <label htmlFor="confirmPassword">
                Confirm new password
              </label>

              <div className="input-wrap">
                <LockKeyhole size={19} />

                <input
                  id="confirmPassword"
                  type={showConfirm ? "text" : "password"}
                  placeholder="Enter your new password again"
                  value={confirmPassword}
                  onChange={(event) =>
                    setConfirmPassword(event.target.value)
                  }
                  autoComplete="new-password"
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() =>
                    setShowConfirm(!showConfirm)
                  }
                  aria-label={
                    showConfirm
                      ? "Hide confirmation"
                      : "Show confirmation"
                  }
                >
                  {showConfirm ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>

              {error && (
                <div className="error-message" role="alert">
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="primary-button"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <LoaderCircle size={19} className="spin" />
                    Updating password...
                  </>
                ) : (
                  "Save new password"
                )}
              </button>
            </form>
          </>
        )}

        <div className="security-note">
          <ShieldCheck size={17} />
          Your account security matters to us.
        </div>
      </section>

      <footer className="footer">
        © 2026 MedNexa AI · Created by Ayanfe Innovation Labs Limited.
      </footer>

      <style jsx>{`
        .reset-page {
          min-height: 100vh;
          padding: 0 6%;
          background: #07191f;
          color: #edf8f7;
          position: relative;
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }

        .background-glow {
          position: absolute;
          width: 600px;
          height: 600px;
          border-radius: 50%;
          background: rgba(28, 190, 158, 0.1);
          filter: blur(130px);
          top: 10%;
          left: 50%;
          transform: translateX(-50%);
          pointer-events: none;
        }

        .header {
          max-width: 1150px;
          width: 100%;
          height: 95px;
          margin: auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          position: relative;
          z-index: 1;
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
          color: white;
        }

        .brand-icon {
          width: 45px;
          height: 45px;
          display: grid;
          place-items: center;
          border-radius: 14px;
          color: #5ce5c5;
          background: rgba(55, 210, 177, 0.12);
          border: 1px solid rgba(55, 210, 177, 0.2);
        }

        .brand strong {
          display: block;
          font-size: 20px;
        }

        .brand small {
          display: block;
          font-size: 8px;
          letter-spacing: 2px;
          color: #80aaa6;
          margin-top: 3px;
        }

        .back-link {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #9bb9b6;
          font-size: 13px;
          text-decoration: none;
        }

        .reset-card {
          width: 100%;
          max-width: 470px;
          margin: 55px auto 75px;
          padding: 48px;
          border-radius: 24px;
          border: 1px solid rgba(135, 190, 181, 0.15);
          background: rgba(12, 38, 43, 0.85);
          box-shadow: 0 35px 100px rgba(0, 0, 0, 0.25);
          position: relative;
          z-index: 1;
          backdrop-filter: blur(20px);
        }

        .main-icon {
          width: 58px;
          height: 58px;
          border-radius: 18px;
          display: grid;
          place-items: center;
          color: #66e2c3;
          background: rgba(61, 212, 176, 0.11);
          margin-bottom: 28px;
        }

        .eyebrow {
          color: #64dfc0;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 2.2px;
        }

        h1 {
          font-size: 29px;
          letter-spacing: -1.2px;
          margin: 13px 0;
        }

        .description {
          color: #91aaa9;
          font-size: 13px;
          line-height: 1.9;
          margin-bottom: 30px;
        }

        form label {
          display: block;
          font-size: 12px;
          font-weight: 600;
          color: #c8dcd9;
          margin-bottom: 10px;
        }

        .input-wrap {
          height: 54px;
          border: 1px solid rgba(143, 185, 178, 0.18);
          background: rgba(255, 255, 255, 0.035);
          border-radius: 12px;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 0 15px;
          color: #76bdb0;
          margin-bottom: 23px;
        }

        .input-wrap:focus-within {
          border-color: #36c6a5;
          box-shadow: 0 0 0 3px rgba(54, 198, 165, 0.09);
        }

        .input-wrap input {
          flex: 1;
          min-width: 0;
          border: none;
          outline: none;
          background: transparent;
          color: white;
          font: inherit;
          font-size: 13px;
        }

        .input-wrap input::placeholder {
          color: #617b79;
        }

        .password-toggle {
          border: none;
          background: none;
          color: #82aaa5;
          display: grid;
          place-items: center;
          cursor: pointer;
        }

        .primary-button {
          width: 100%;
          min-height: 53px;
          border: none;
          border-radius: 12px;
          background: linear-gradient(100deg, #20b996, #40d9b2);
          color: #05241f;
          font-size: 13px;
          font-weight: 800;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          text-decoration: none;
          transition: transform 0.2s, filter 0.2s;
        }

        .primary-button:hover {
          transform: translateY(-2px);
          filter: brightness(1.08);
        }

        .primary-button:disabled {
          opacity: 0.65;
          cursor: wait;
          transform: none;
        }

        .error-message {
          background: rgba(255, 85, 85, 0.09);
          border: 1px solid rgba(255, 100, 100, 0.22);
          color: #ffaaaa;
          padding: 12px;
          border-radius: 10px;
          font-size: 12px;
          line-height: 1.6;
          margin: -7px 0 17px;
        }

        .security-note {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 8px;
          color: #78928e;
          font-size: 10px;
          margin-top: 28px;
          text-align: center;
        }

        .footer {
          position: relative;
          z-index: 1;
          text-align: center;
          color: #66817e;
          font-size: 10px;
          padding-bottom: 25px;
          margin-top: auto;
        }

        .spin {
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }

        @media (max-width: 480px) {
          .reset-page {
            padding: 0 16px;
          }

          .header {
            height: 80px;
          }

          .brand strong {
            font-size: 17px;
          }

          .back-link {
            font-size: 11px;
          }

          .reset-card {
            margin: 35px auto 55px;
            padding: 35px 25px;
          }

          h1 {
            font-size: 25px;
          }
        }
      `}</style>
    </main>
  );
}
