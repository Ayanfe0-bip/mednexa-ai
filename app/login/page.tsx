"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Activity,
  ArrowLeft,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
  LoaderCircle,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const supabase = createClient();

      const { error: loginError } =
        await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

      if (loginError) {
        setError(loginError.message);
        return;
      }

      router.replace("/dashboard");
      router.refresh();
    } catch {
      setError(
        "Unable to connect right now. Please check your configuration and try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="login-page">
      <div className="login-background" />

      <header className="login-header">
        <Link href="/" className="login-brand">
          <span className="brand-icon">
            <Activity size={23} />
          </span>
          <span>
            <strong>MedNexa</strong>
            <small>INTELLIGENT HEALTHCARE</small>
          </span>
        </Link>

        <Link href="/" className="back-link">
          <ArrowLeft size={16} />
          Back home
        </Link>
      </header>

      <section className="login-container">
        <div className="login-visual">
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />

          <div className="visual-icon">
            <Activity size={48} strokeWidth={1.5} />
          </div>

          <span className="visual-label">
            YOUR HEALTH, CONNECTED
          </span>

          <h2>
            A smarter way
            <br />
            to understand
            <br />
            your health.
          </h2>

          <p>
            Your personal space for health information,
            wellness insights and intelligent healthcare support.
          </p>

          <div className="visual-security">
            <ShieldCheck size={18} />
            <span>Designed with privacy in mind</span>
          </div>
        </div>

        <div className="login-card">
          <div className="card-top-icon">
            <LockKeyhole size={23} />
          </div>

          <span className="eyebrow">WELCOME BACK</span>

          <h1>Sign in to MedNexa</h1>

          <p className="login-description">
            Access your personal healthcare workspace.
          </p>

          <form onSubmit={handleLogin}>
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

            <div className="password-heading">
              <label htmlFor="password">Password</label>

              <Link href="/forgot-password">
                Forgot password?
              </Link>
            </div>

            <div className="input-wrap">
              <LockKeyhole size={19} />
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(event) =>
                  setPassword(event.target.value)
                }
                autoComplete="current-password"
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

            {error && (
              <div className="login-error" role="alert">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="login-submit"
              disabled={loading}
            >
              {loading ? (
                <>
                  <LoaderCircle
                    size={19}
                    className="spin"
                  />
                  Signing in...
                </>
              ) : (
                "Sign in to your account"
              )}
            </button>
          </form>

          <div className="login-divider">
            <span />
            <small>NEW TO MEDNEXA?</small>
            <span />
          </div>

          <Link href="/register" className="register-link">
            Create your free account
          </Link>

          <div className="login-footer">
            <ShieldCheck size={15} />
            <span>
              Your health information deserves careful protection.
            </span>
          </div>
        </div>
      </section>

      <footer className="page-footer">
        © 2026 MedNexa AI · Created by Ayanfe Innovation Labs Limited.
      </footer>

      <style jsx>{`
        .login-page {
          min-height: 100vh;
          background: #07191f;
          color: #edf8f7;
          position: relative;
          overflow: hidden;
          padding: 0 6%;
        }

        .login-background {
          position: absolute;
          width: 650px;
          height: 650px;
          border-radius: 50%;
          background: rgba(24, 184, 158, 0.09);
          filter: blur(120px);
          top: 10%;
          left: 20%;
          pointer-events: none;
        }

        .login-header {
          height: 100px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          position: relative;
          z-index: 2;
          max-width: 1250px;
          margin: auto;
        }

        .login-brand {
          display: flex;
          gap: 12px;
          align-items: center;
          color: white;
          text-decoration: none;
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

        .login-brand strong {
          display: block;
          font-size: 20px;
          letter-spacing: -0.7px;
        }

        .login-brand small {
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
          text-decoration: none;
          font-size: 13px;
        }

        .login-container {
          max-width: 1100px;
          min-height: 650px;
          margin: 20px auto 60px;
          display: grid;
          grid-template-columns: 1fr 0.9fr;
          position: relative;
          z-index: 1;
          border: 1px solid rgba(135, 190, 181, 0.13);
          border-radius: 28px;
          overflow: hidden;
          background: rgba(12, 38, 43, 0.72);
          box-shadow: 0 35px 100px rgba(0, 0, 0, 0.25);
          backdrop-filter: blur(20px);
        }

        .login-visual {
          padding: 75px 55px;
          background:
            radial-gradient(
              circle at 20% 20%,
              rgba(35, 196, 166, 0.2),
              transparent 40%
            ),
            linear-gradient(145deg, #0d3437, #092329 75%);
          position: relative;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .visual-orbit {
          position: absolute;
          border: 1px solid rgba(95, 225, 195, 0.12);
          border-radius: 50%;
          pointer-events: none;
        }

        .orbit-one {
          width: 430px;
          height: 430px;
          right: -200px;
          top: -150px;
        }

        .orbit-two {
          width: 330px;
          height: 330px;
          right: -150px;
          top: -100px;
        }

        .visual-icon {
          width: 90px;
          height: 90px;
          border-radius: 27px;
          display: grid;
          place-items: center;
          color: #64edc8;
          background: rgba(67, 224, 185, 0.1);
          border: 1px solid rgba(67, 224, 185, 0.2);
          margin-bottom: 38px;
          box-shadow: 0 0 55px rgba(40, 210, 170, 0.12);
        }

        .visual-label,
        .eyebrow {
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 2.5px;
          color: #64dfc0;
        }

        .login-visual h2 {
          font-size: clamp(34px, 4vw, 49px);
          line-height: 1.14;
          letter-spacing: -2px;
          margin: 20px 0;
          font-weight: 700;
        }

        .login-visual p {
          max-width: 370px;
          color: #a2c3bd;
          font-size: 14px;
          line-height: 1.9;
        }

        .visual-security {
          display: flex;
          align-items: center;
          gap: 10px;
          color: #8fdac8;
          font-size: 12px;
          margin-top: 48px;
        }

        .login-card {
          padding: 65px 55px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          background: rgba(8, 29, 34, 0.85);
        }

        .card-top-icon {
          width: 49px;
          height: 49px;
          display: grid;
          place-items: center;
          color: #66e2c3;
          background: rgba(61, 212, 176, 0.11);
          border-radius: 15px;
          margin-bottom: 27px;
        }

        .login-card h1 {
          font-size: 30px;
          letter-spacing: -1.2px;
          margin: 13px 0 8px;
        }

        .login-description {
          color: #91aaa9;
          font-size: 13px;
          margin-bottom: 35px;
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
          margin-bottom: 24px;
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

        .password-heading {
          display: flex;
          justify-content: space-between;
        }

        .password-heading a {
          color: #5bdcba;
          font-size: 11px;
          text-decoration: none;
        }

        .password-toggle {
          background: none;
          border: none;
          color: #82aaa5;
          display: grid;
          place-items: center;
          cursor: pointer;
        }

        .login-submit {
          width: 100%;
          height: 54px;
          border: none;
          border-radius: 12px;
          background: linear-gradient(100deg, #20b996, #40d9b2);
          color: #05241f;
          font-size: 13px;
          font-weight: 800;
          cursor: pointer;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 10px;
          transition: transform 0.2s, filter 0.2s;
        }

        .login-submit:hover {
          transform: translateY(-2px);
          filter: brightness(1.08);
        }

        .login-submit:disabled {
          opacity: 0.65;
          cursor: wait;
          transform: none;
        }

        .login-error {
          background: rgba(255, 85, 85, 0.09);
          border: 1px solid rgba(255, 100, 100, 0.22);
          color: #ffaaaa;
          padding: 12px;
          border-radius: 10px;
          font-size: 12px;
          margin: -8px 0 18px;
          line-height: 1.6;
        }

        .login-divider {
          display: flex;
          align-items: center;
          gap: 13px;
          margin: 30px 0 20px;
        }

        .login-divider span {
          flex: 1;
          height: 1px;
          background: rgba(143, 185, 178, 0.13);
        }

        .login-divider small {
          font-size: 9px;
          letter-spacing: 1.5px;
          color: #75908c;
        }

        .register-link {
          height: 51px;
          border: 1px solid rgba(93, 207, 178, 0.3);
          border-radius: 11px;
          display: grid;
          place-items: center;
          color: #70dfc0;
          font-size: 13px;
          font-weight: 700;
          text-decoration: none;
          transition: background 0.2s;
        }

        .register-link:hover {
          background: rgba(67, 224, 185, 0.08);
        }

        .login-footer {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          color: #78928e;
          font-size: 10px;
          margin-top: 28px;
          text-align: center;
        }

        .page-footer {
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
          .login-container {
            grid-template-columns: 1fr;
            max-width: 520px;
          }

          .login-visual {
            padding: 45px 35px;
            min-height: 340px;
          }

          .visual-icon {
            width: 65px;
            height: 65px;
            border-radius: 20px;
            margin-bottom: 25px;
          }

          .visual-icon :global(svg) {
            width: 35px;
          }

          .login-visual h2 {
            font-size: 35px;
          }

          .visual-security {
            margin-top: 25px;
          }

          .login-card {
            padding: 45px 35px;
          }
        }

        @media (max-width: 480px) {
          .login-page {
            padding: 0 16px;
          }

          .login-header {
            height: 80px;
          }

          .login-brand strong {
            font-size: 17px;
          }

          .back-link {
            font-size: 11px;
          }

          .login-container {
            margin-top: 10px;
            border-radius: 20px;
          }

          .login-visual {
            padding: 35px 25px;
            min-height: 310px;
          }

          .login-card {
            padding: 38px 24px;
          }

          .login-card h1 {
            font-size: 25px;
          }
        }
      `}</style>
    </main>
  );
              }
