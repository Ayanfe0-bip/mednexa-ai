"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Activity,
  ArrowLeft,
  Eye,
  EyeOff,
  UserRound,
  Mail,
  LockKeyhole,
  ShieldCheck,
  LoaderCircle,
  CheckCircle2,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function RegisterPage() {
  const router = useRouter();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleRegister(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (password.length < 8) {
      setError("Your password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Your passwords do not match.");
      return;
    }

    if (!acceptedTerms) {
      setError("Please accept the terms and privacy notice to continue.");
      return;
    }

    setLoading(true);

    try {
      const supabase = createClient();

      const { data, error: signupError } =
        await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: {
              full_name: fullName.trim(),
            },
            emailRedirectTo: `${window.location.origin}/auth/callback`,
          },
        });

      if (signupError) {
        setError(signupError.message);
        return;
      }

      if (data.session) {
        router.replace("/dashboard");
        router.refresh();
        return;
      }

      setSuccess(
        "Your account has been created. Please check your email and follow the confirmation link to activate your account."
      );
    } catch {
      setError(
        "We could not create your account. Please check your connection and try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="register-page">
      <div className="register-glow" />

      <header className="register-header">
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
          Sign in instead
        </Link>
      </header>

      <section className="register-container">
        <div className="register-card">
          <div className="top-icon">
            <UserRound size={24} />
          </div>

          <span className="eyebrow">YOUR HEALTHCARE JOURNEY</span>

          <h1>Create your account</h1>

          <p className="description">
            Join MedNexa and access your personal healthcare workspace.
          </p>

          {success ? (
            <div className="success-panel">
              <CheckCircle2 size={42} />

              <h2>Check your email</h2>

              <p>{success}</p>

              <Link href="/login" className="submit-button">
                Continue to sign in
              </Link>
            </div>
          ) : (
            <form onSubmit={handleRegister}>
              <label htmlFor="fullName">Full name</label>

              <div className="input-wrap">
                <UserRound size={19} />

                <input
                  id="fullName"
                  type="text"
                  placeholder="Enter your full name"
                  value={fullName}
                  onChange={(event) =>
                    setFullName(event.target.value)
                  }
                  autoComplete="name"
                  required
                />
              </div>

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

              <label htmlFor="password">Create password</label>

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
                Confirm password
              </label>

              <div className="input-wrap">
                <LockKeyhole size={19} />

                <input
                  id="confirmPassword"
                  type={showConfirm ? "text" : "password"}
                  placeholder="Enter your password again"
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

              <label className="terms-row">
                <input
                  type="checkbox"
                  checked={acceptedTerms}
                  onChange={(event) =>
                    setAcceptedTerms(event.target.checked)
                  }
                />

                <span>
                  I agree to the MedNexa terms of service and
                  privacy notice.
                </span>
              </label>

              {error && (
                <div className="error-message" role="alert">
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="submit-button"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <LoaderCircle size={19} className="spin" />
                    Creating account...
                  </>
                ) : (
                  "Create my account"
                )}
              </button>
            </form>
          )}

          <div className="security-note">
            <ShieldCheck size={17} />
            <span>
              Your account is protected by Supabase authentication.
            </span>
          </div>

          <div className="login-prompt">
            Already have an account?{" "}
            <Link href="/login">Sign in</Link>
          </div>
        </div>

        <div className="register-side">
          <div className="side-symbol">
            <Activity size={45} />
          </div>

          <span>INTELLIGENT HEALTHCARE</span>

          <h2>
            Better health
            <br />
            starts with
            <br />
            better information.
          </h2>

          <p>
            Explore medical knowledge, understand health
            information and build healthier habits with
            MedNexa AI.
          </p>

          <div className="side-feature">
            <CheckCircle2 size={17} />
            Personal healthcare workspace
          </div>

          <div className="side-feature">
            <CheckCircle2 size={17} />
            Medical knowledge and education
          </div>

          <div className="side-feature">
            <CheckCircle2 size={17} />
            Health tracking tools
          </div>

          <small className="side-disclaimer">
            MedNexa provides health information and educational
            support, not a replacement for professional medical care.
          </small>
        </div>
      </section>

      <footer className="register-footer">
        © 2026 MedNexa AI · Created by Ayanfe Innovation Labs Limited.
      </footer>

      <style jsx>{`
        .register-page {
          min-height: 100vh;
          background: #07191f;
          color: #edf8f7;
          padding: 0 6%;
          position: relative;
          overflow: hidden;
        }

        .register-glow {
          position: absolute;
          width: 650px;
          height: 650px;
          background: rgba(28, 190, 158, 0.09);
          filter: blur(130px);
          border-radius: 50%;
          top: 5%;
          left: 25%;
          pointer-events: none;
        }

        .register-header {
          max-width: 1150px;
          height: 95px;
          margin: auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
          position: relative;
          z-index: 2;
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
          letter-spacing: -0.7px;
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

        .register-container {
          max-width: 1080px;
          margin: 20px auto 55px;
          display: grid;
          grid-template-columns: 1fr 0.85fr;
          border: 1px solid rgba(135, 190, 181, 0.14);
          border-radius: 26px;
          overflow: hidden;
          background: rgba(12, 38, 43, 0.75);
          box-shadow: 0 35px 100px rgba(0, 0, 0, 0.25);
          position: relative;
          z-index: 1;
          backdrop-filter: blur(20px);
        }

        .register-card {
          padding: 48px 55px;
          background: rgba(8, 29, 34, 0.88);
        }

        .top-icon {
          width: 48px;
          height: 48px;
          display: grid;
          place-items: center;
          border-radius: 15px;
          background: rgba(61, 212, 176, 0.11);
          color: #66e2c3;
          margin-bottom: 22px;
        }

        .eyebrow {
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 2.2px;
          color: #64dfc0;
        }

        h1 {
          font-size: 30px;
          letter-spacing: -1.2px;
          margin: 12px 0 8px;
        }

        .description {
          color: #91aaa9;
          font-size: 13px;
          line-height: 1.7;
          margin-bottom: 28px;
        }

        form > label {
          display: block;
          font-size: 12px;
          font-weight: 600;
          color: #c8dcd9;
          margin-bottom: 9px;
        }

        .input-wrap {
          height: 51px;
          border: 1px solid rgba(143, 185, 178, 0.18);
          background: rgba(255, 255, 255, 0.035);
          border-radius: 11px;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 0 14px;
          color: #76bdb0;
          margin-bottom: 19px;
          transition: border 0.2s, box-shadow 0.2s;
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

        .terms-row {
          display: flex !important;
          align-items: flex-start;
          gap: 10px;
          color: #9bb4b0 !important;
          font-weight: 400 !important;
          font-size: 11px !important;
          line-height: 1.6;
          margin: 5px 0 20px;
          cursor: pointer;
        }

        .terms-row input {
          accent-color: #32c7a4;
          margin-top: 2px;
          width: 15px;
          height: 15px;
        }

        .submit-button {
          width: 100%;
          min-height: 52px;
          border: none;
          border-radius: 11px;
          background: linear-gradient(100deg, #20b996, #40d9b2);
          color: #05241f;
          font-size: 13px;
          font-weight: 800;
          cursor: pointer;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 10px;
          text-decoration: none;
          transition: transform 0.2s, filter 0.2s;
        }

        .submit-button:hover {
          transform: translateY(-2px);
          filter: brightness(1.08);
        }

        .submit-button:disabled {
          opacity: 0.65;
          cursor: wait;
          transform: none;
        }

        .error-message {
          padding: 12px;
          border-radius: 10px;
          border: 1px solid rgba(255, 100, 100, 0.22);
          background: rgba(255, 85, 85, 0.09);
          color: #ffaaaa;
          font-size: 12px;
          line-height: 1.6;
          margin-bottom: 16px;
        }

        .success-panel {
          text-align: center;
          padding: 30px 0;
          color: #65e4c1;
        }

        .success-panel h2 {
          color: #edf8f7;
          font-size: 23px;
          margin: 18px 0 10px;
        }

        .success-panel p {
          color: #9bb9b6;
          font-size: 13px;
          line-height: 1.8;
          margin-bottom: 25px;
        }

        .security-note {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 8px;
          color: #78928e;
          font-size: 10px;
          margin-top: 25px;
          text-align: center;
        }

        .login-prompt {
          text-align: center;
          color: #91aaa9;
          font-size: 12px;
          margin-top: 22px;
        }

        .login-prompt a {
          color: #62dfbe;
          text-decoration: none;
          font-weight: 700;
        }

        .register-side {
          padding: 65px 45px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          background:
            radial-gradient(
              circle at 20% 20%,
              rgba(35, 196, 166, 0.2),
              transparent 40%
            ),
            linear-gradient(145deg, #0d3437, #092329 75%);
        }

        .side-symbol {
          width: 85px;
          height: 85px;
          display: grid;
          place-items: center;
          color: #64edc8;
          background: rgba(67, 224, 185, 0.1);
          border: 1px solid rgba(67, 224, 185, 0.2);
          border-radius: 25px;
          margin-bottom: 30px;
          box-shadow: 0 0 55px rgba(40, 210, 170, 0.12);
        }

        .register-side > span {
          font-size: 10px;
          letter-spacing: 2px;
          font-weight: 800;
          color: #64dfc0;
        }

        .register-side h2 {
          font-size: 39px;
          line-height: 1.16;
          letter-spacing: -1.6px;
          margin: 18px 0;
        }

        .register-side > p {
          color: #a2c3bd;
          font-size: 13px;
          line-height: 1.9;
          max-width: 340px;
          margin-bottom: 30px;
        }

        .side-feature {
          display: flex;
          align-items: center;
          gap: 11px;
          color: #b4d7ce;
          font-size: 12px;
          margin: 9px 0;
        }

        .side-feature :global(svg) {
          color: #63e1bd;
        }

        .side-disclaimer {
          color: #779d97;
          font-size: 10px;
          line-height: 1.7;
          margin-top: 35px;
          max-width: 340px;
        }

        .register-footer {
          position: relative;
          z-index: 1;
          text-align: center;
          color: #66817e;
          font-size: 10px;
          padding-bottom: 25px;
        }

        .spin {
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }

        @media (max-width: 850px) {
          .register-container {
            grid-template-columns: 1fr;
            max-width: 530px;
          }

          .register-side {
            padding: 45px;
          }

          .register-side h2 {
            font-size: 34px;
          }
        }

        @media (max-width: 480px) {
          .register-page {
            padding: 0 15px;
          }

          .register-header {
            height: 80px;
          }

          .brand strong {
            font-size: 17px;
          }

          .register-card {
            padding: 38px 24px;
          }

          .register-side {
            padding: 38px 25px;
          }

          h1 {
            font-size: 26px;
          }

          .register-side h2 {
            font-size: 32px;
          }
        }
      `}</style>
    </main>
  );
}
