"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowLeft,
  Mail,
  ShieldCheck,
  LoaderCircle,
  CheckCircle2,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const supabase = createClient();

      const { error: resetError } =
        await supabase.auth.resetPasswordForEmail(email.trim(), {
          redirectTo: `${window.location.origin}/reset-password`,
        });

      if (resetError) {
        setError(resetError.message);
        return;
      }

      setSuccess(true);
    } catch {
      setError(
        "We couldn't process your request. Please check your connection and try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="recovery-page">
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

      <section className="recovery-card">
        <div className="main-icon">
          {success ? (
            <CheckCircle2 size={29} />
          ) : (
            <Mail size={29} />
          )}
        </div>

        {success ? (
          <>
            <span className="eyebrow">EMAIL REQUEST SENT</span>

            <h1>Check your inbox</h1>

            <p className="description">
              If an account exists for this email address, you'll
              receive a password recovery link. Follow the
              instructions in that email to reset your password.
            </p>

            <div className="email-display">
              <Mail size={17} />
              {email}
            </div>

            <Link href="/login" className="primary-button">
              Return to sign in
            </Link>
          </>
        ) : (
          <>
            <span className="eyebrow">ACCOUNT RECOVERY</span>

            <h1>Forgot your password?</h1>

            <p className="description">
              Don't worry. Enter the email address associated
              with your account and we'll send you a recovery link.
            </p>

            <form onSubmit={handleSubmit}>
              <label htmlFor="email">Email address</label>

              <div className="input-wrap">
                <Mail size={19} />

                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(event) =>
                    setEmail(event.target.value)
                  }
                  autoComplete="email"
                  required
                />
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
                    Sending recovery link...
                  </>
                ) : (
                  "Send recovery link"
                )}
              </button>
            </form>
          </>
        )}

        <div className="security-note">
          <ShieldCheck size={17} />
          <span>Your account security matters to us.</span>
        </div>
      </section>

      <footer className="footer">
        © 2026 MedNexa AI · Created by Ayanfe Innovation Labs Limited.
      </footer>

      <style jsx>{`
        .recovery-page {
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

        .recovery-card {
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

        .email-display {
          min-height: 48px;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 0 13px;
          border-radius: 11px;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(143, 185, 178, 0.14);
          color: #a9d8cc;
          font-size: 12px;
          margin-bottom: 22px;
          overflow-wrap: anywhere;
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
          .recovery-page {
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

          .recovery-card {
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
