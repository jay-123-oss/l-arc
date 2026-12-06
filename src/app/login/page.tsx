"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "signup">("login");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      if (params.get("mode") === "signup") {
        setMode("signup");
      }
    }
  }, []);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) return;
    setError(null);
    setSubmitted(true);
    try {
      const res = await fetch("/api/auth/learner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode, name, email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Something went wrong.");
        setSubmitted(false);
        return;
      }
      router.push("/courses");
    } catch {
      setError("Network error. Please try again.");
      setSubmitted(false);
    }
  };

  return (
    <div
      style={{
        position: "relative",
        minHeight: "100vh",
        width: "100vw",
        display: "flex",
        backgroundColor: "#f2efe9",
        overflow: "hidden",
        fontFamily: '"Neue Montreal", sans-serif',
      }}
    >
      {/* SVG ClipPath for sweeping convex curve matching reference */}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          <clipPath id="larc-curve-clip" clipPathUnits="objectBoundingBox">
            <path d="M 0.08 0 C 0.01 0.34, 0.03 0.68, 0.16 1 L 1 1 L 1 0 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Left Half: Full-bleed L-ARC Editorial Image */}
      <div
        className="larc-auth-left"
        style={{
          position: "relative",
          width: "46%",
          minHeight: "100vh",
          overflow: "hidden",
          flexShrink: 0,
        }}
      >
        <img
          src="/media/events-workshop.jpg"
          alt="L-ARC collaborative learning studio"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
            display: "block",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(180deg, rgba(20,19,15,0.12) 0%, rgba(20,19,15,0.38) 100%)",
          }}
        />
      </div>

      {/* Right Half: Sweeping Curved Arc Panel */}
      <div
        className="larc-auth-right"
        style={{
          position: "relative",
          flex: 1,
          marginLeft: "-12%",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "48px 48px 48px 16%",
          backgroundColor: "#efeee9",
          clipPath: "url(#larc-curve-clip)",
          zIndex: 2,
        }}
      >
        {/* Top-right Close Button */}
        <Link
          href="/"
          aria-label="Back to home"
          style={{
            position: "absolute",
            top: "28px",
            right: "32px",
            width: "36px",
            height: "36px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#242424",
            textDecoration: "none",
            opacity: 0.75,
            transition: "opacity 0.2s ease",
          }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <line x1="6" y1="6" x2="18" y2="18" />
            <line x1="18" y1="6" x2="6" y2="18" />
          </svg>
        </Link>

        {/* Centered Auth Card */}
        <div style={{ width: "100%", maxWidth: "380px", textAlign: "center" }}>
          {/* L-ARC Emblem */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: "28px" }}>
            <img
              src="/media/larc-logo.png"
              alt="L-ARC logo"
              style={{
                height: "44px",
                width: "auto",
                objectFit: "contain",
                mixBlendMode: "multiply",
              }}
            />
            <span
              style={{
                marginTop: "6px",
                fontSize: "11px",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#57564f",
              }}
            >
              L-ARC
            </span>
          </div>

          <h1
            style={{
              fontFamily: "Aime, Georgia, serif",
              fontSize: "clamp(32px, 3.2vw, 46px)",
              fontWeight: 300,
              lineHeight: 1.04,
              letterSpacing: "-0.025em",
              color: "#242424",
              margin: 0,
            }}
          >
            Together we learn,
            <br />
            together we build.
          </h1>

          <p
            style={{
              marginTop: "14px",
              fontSize: "14px",
              lineHeight: 1.45,
              color: "#57564f",
            }}
          >
            {mode === "login"
              ? "Sign in to your L-ARC account for courses, sandbox & live sessions."
              : "Create your L-ARC account to start hands-on courses & workshops."}
          </p>

          {/* Mode Toggle */}
          <div
            style={{
              display: "inline-flex",
              gap: "4px",
              padding: "4px",
              background: "#e6e1d7",
              borderRadius: "6px",
              marginTop: "22px",
            }}
          >
            {error && (
              <div
                style={{
                  fontSize: "12.5px",
                  color: "#8b261d",
                  background: "rgba(139,38,29,0.08)",
                  padding: "8px 12px",
                  borderRadius: "4px",
                  textAlign: "left",
                }}
              >
                {error}
              </div>
            )}

            <button
              type="button"
              onClick={() => setMode("login")}
              style={{
                padding: "7px 18px",
                borderRadius: "4px",
                border: "none",
                fontSize: "12.5px",
                cursor: "pointer",
                background: mode === "login" ? "#242424" : "transparent",
                color: mode === "login" ? "#f2efe9" : "#474747",
                transition: "all 0.2s ease",
              }}
            >
              Login
            </button>
            {error && (
              <div
                style={{
                  fontSize: "12.5px",
                  color: "#8b261d",
                  background: "rgba(139,38,29,0.08)",
                  padding: "8px 12px",
                  borderRadius: "4px",
                  textAlign: "left",
                }}
              >
                {error}
              </div>
            )}

            <button
              type="button"
              onClick={() => setMode("signup")}
              style={{
                padding: "7px 18px",
                borderRadius: "4px",
                border: "none",
                fontSize: "12.5px",
                cursor: "pointer",
                background: mode === "signup" ? "#242424" : "transparent",
                color: mode === "signup" ? "#f2efe9" : "#474747",
                transition: "all 0.2s ease",
              }}
            >
              Sign Up
            </button>
          </div>

          <form
            onSubmit={handleSubmit}
            style={{
              marginTop: "24px",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            {mode === "signup" && (
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                style={{
                  width: "100%",
                  height: "46px",
                  padding: "0 16px",
                  background: "#ffffff",
                  border: "1px solid rgba(36, 36, 36, 0.14)",
                  borderRadius: "3px",
                  fontSize: "14px",
                  color: "#242424",
                  outline: "none",
                }}
              />
            )}

            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              style={{
                width: "100%",
                height: "46px",
                padding: "0 16px",
                background: "#ffffff",
                border: "1px solid rgba(36, 36, 36, 0.14)",
                borderRadius: "3px",
                fontSize: "14px",
                color: "#242424",
                outline: "none",
              }}
            />

            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              style={{
                width: "100%",
                height: "46px",
                padding: "0 16px",
                background: "#ffffff",
                border: "1px solid rgba(36, 36, 36, 0.14)",
                borderRadius: "3px",
                fontSize: "14px",
                color: "#242424",
                outline: "none",
              }}
            />

            {error && (
              <div
                style={{
                  fontSize: "12.5px",
                  color: "#8b261d",
                  background: "rgba(139,38,29,0.08)",
                  padding: "8px 12px",
                  borderRadius: "4px",
                  textAlign: "left",
                }}
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              style={{
                width: "100%",
                height: "48px",
                marginTop: "4px",
                background: "#0d0d0d",
                color: "#f2efe9",
                border: "none",
                borderRadius: "3px",
                fontFamily: "Aime, Georgia, serif",
                fontSize: "16px",
                letterSpacing: "0.02em",
                cursor: "pointer",
                transition: "background 0.2s ease",
              }}
            >
              {submitted ? "Redirecting…" : "Continue"}
            </button>
          </form>

          <p style={{ marginTop: "18px", fontSize: "12px", color: "#6b6860" }}>
            Admin CMS access?{" "}
            <Link href="/admin" style={{ color: "#242424", textDecoration: "underline" }}>
              Sign in at /admin
            </Link>
          </p>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 900px) {
          .larc-auth-left {
            display: none !important;
          }
          .larc-auth-right {
            margin-left: 0 !important;
            border-radius: 0 !important;
            padding: 36px 24px !important;
            box-shadow: none !important;
          }
        }
      `}</style>
    </div>
  );
}
