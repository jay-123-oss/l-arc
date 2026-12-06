"use client";

import { useState } from "react";
import Link from "next/link";

interface Tier {
  id: "silver" | "gold" | "diamond";
  roman: string;
  name: string;
  price: string;
  cadence: string;
  tagline: string;
  featured?: boolean;
  appAccess: string[];
}

const TIERS: Tier[] = [
  {
    id: "silver",
    roman: "I",
    name: "Silver Fellowship",
    price: "₹9,999",
    cadence: "6 months · App Access",
    tagline: "Core structured courses and runnable sandbox inside the L-ARC mobile app.",
    appAccess: [
      "Full access to all 6 core engineering courses in the app",
      "In-lesson Practical Sandbox (standard compute)",
      "Course discussion community & peer Q&A",
      "Verified course completion certificates",
      "Progress & milestone tracking",
    ],
  },
  {
    id: "gold",
    roman: "II",
    name: "Gold Fellowship",
    price: "₹29,999",
    cadence: "12 months · Full App + Live",
    tagline: "Complete app ecosystem with AI doubt solving, live classes, and placement prep.",
    featured: true,
    appAccess: [
      "Everything in Silver Fellowship",
      "Unlimited course-grounded AI Doubt Solving in-app",
      "Weekly Live Classes & single-topic Workshops",
      "Timed Coding Contests with full editorials",
      "Monthly 1-on-1 Mentor check-in",
      "Internship & Placement Prep tracks",
    ],
  },
  {
    id: "diamond",
    roman: "III",
    name: "Diamond Fellowship",
    price: "₹49,999",
    cadence: "Lifetime App + 1-on-1 Mentorship",
    tagline: "Dedicated practitioner mentorship, team hackathons, and direct referral pathways.",
    appAccess: [
      "Everything in Gold Fellowship",
      "Weekly 1-on-1 sessions with industry practitioners",
      "Team Hackathons & graded Capstone reviews",
      "Priority Practical Sandbox compute & offline app sync",
      "Direct Fellowship & Placement referral review",
      "Lifetime access to future courses & app updates",
    ],
  },
];

const MATRIX_ROWS = [
  { feature: "Structured Courses (All 6 Tracks)", silver: "Included", gold: "Included", diamond: "Lifetime" },
  { feature: "In-App Practical Sandbox", silver: "Standard", gold: "Priority", diamond: "Dedicated Compute" },
  { feature: "AI Doubt Solving (Course-Grounded)", silver: "—", gold: "Unlimited", diamond: "Unlimited + Escalation" },
  { feature: "Live Classes & Workshops", silver: "—", gold: "Weekly Access", diamond: "All Sessions + Recordings" },
  { feature: "Coding Contests & Editorials", silver: "View Only", gold: "Full Entry", diamond: "Full Entry + Review" },
  { feature: "1-on-1 Instructor Mentorship", silver: "—", gold: "Monthly", diamond: "Weekly" },
  { feature: "Hackathons & Capstone Review", silver: "—", gold: "Included", diamond: "1-on-1 Jury Review" },
  { feature: "Internship & Placement Referral", silver: "—", gold: "Prep Track", diamond: "Direct Referral" },
];

export default function FellowshipPage() {
  const [selectedTier, setSelectedTier] = useState<Tier | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [goal, setGoal] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successId, setSuccessId] = useState<string | null>(null);

  const openApply = (tier: Tier) => {
    setSelectedTier(tier);
    setError(null);
    setSuccessId(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTier) return;
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/fellowship", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tier: selectedTier.id,
          name,
          email,
          goal,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not submit application.");
        setSubmitting(false);
        return;
      }
      setSuccessId(data.id);
      setSubmitting(false);
    } catch {
      setError("Network error. Please try again.");
      setSubmitting(false);
    }
  };

  return (
    <div
      style={{
        backgroundColor: "#f2efe9",
        color: "#242424",
        minHeight: "100vh",
        fontFamily: '"Neue Montreal", sans-serif',
      }}
    >
      {/* Hero */}
      <section
        style={{
          padding: "136px 24px 72px",
          maxWidth: "1200px",
          margin: "0 auto",
          textAlign: "center",
        }}
      >
        <div
          style={{
            display: "inline-block",
            padding: "6px 14px",
            borderRadius: "999px",
            background: "#dfd7c9",
            fontSize: "12px",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "#242424",
            marginBottom: "20px",
          }}
        >
          L-ARC Fellowship · Mobile App Access
        </div>

        <h1
          style={{
            fontFamily: "Aime, Georgia, serif",
            fontSize: "clamp(40px, 5.2vw, 76px)",
            fontWeight: 300,
            lineHeight: 0.96,
            letterSpacing: "-0.03em",
            margin: "0 auto",
            maxWidth: "16ch",
          }}
        >
          One fellowship, unlocked inside the app.
        </h1>

        <p
          style={{
            margin: "22px auto 0",
            maxWidth: "56ch",
            fontSize: "16px",
            lineHeight: 1.55,
            color: "#57564f",
          }}
        >
          Choose between Silver, Gold, and Diamond fellowship tiers. Each plan unlocks progressive
          courses, sandbox compute, AI doubt solving, live classes, and mentorship directly in the
          L-ARC mobile app.
        </p>
      </section>

      {/* 3 Tier Cards */}
      <section
        style={{
          padding: "0 24px 88px",
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "20px",
          alignItems: "stretch",
        }}
      >
        {TIERS.map((tier) => {
          const isDark = Boolean(tier.featured);
          return (
            <div
              key={tier.id}
              style={{
                background: isDark ? "#242424" : "#f7f5f0",
                color: isDark ? "#f2efe9" : "#242424",
                border: isDark ? "1px solid #242424" : "1px solid rgba(36,36,36,0.14)",
                borderRadius: "10px",
                padding: "32px 28px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                boxShadow: isDark ? "0 24px 60px rgba(0,0,0,0.14)" : "none",
              }}
            >
              <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    fontSize: "12px",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    opacity: 0.7,
                  }}
                >
                  <span>{tier.roman} · Tier</span>
                  {tier.featured && (
                    <span
                      style={{
                        background: "#dfd7c9",
                        color: "#242424",
                        padding: "4px 10px",
                        borderRadius: "999px",
                        fontSize: "10.5px",
                        fontWeight: 500,
                      }}
                    >
                      Recommended
                    </span>
                  )}
                </div>

                <h2
                  style={{
                    fontFamily: "Aime, Georgia, serif",
                    fontSize: "34px",
                    fontWeight: 300,
                    margin: "16px 0 6px",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {tier.name}
                </h2>

                <div style={{ display: "flex", alignItems: "baseline", gap: "10px", marginTop: "8px" }}>
                  <span
                    style={{
                      fontFamily: "Aime, Georgia, serif",
                      fontSize: "42px",
                      fontWeight: 300,
                      letterSpacing: "-0.03em",
                    }}
                  >
                    {tier.price}
                  </span>
                  <span style={{ fontSize: "12.5px", opacity: 0.7 }}>{tier.cadence}</span>
                </div>

                <p
                  style={{
                    marginTop: "14px",
                    fontSize: "14px",
                    lineHeight: 1.5,
                    opacity: 0.82,
                  }}
                >
                  {tier.tagline}
                </p>

                <div
                  style={{
                    marginTop: "24px",
                    paddingTop: "20px",
                    borderTop: isDark
                      ? "1px solid rgba(242,239,233,0.16)"
                      : "1px solid rgba(36,36,36,0.1)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "12px",
                  }}
                >
                  <div style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.1em", opacity: 0.65 }}>
                    App Features Included
                  </div>
                  {tier.appAccess.map((item) => (
                    <div
                      key={item}
                      style={{
                        display: "flex",
                        gap: "10px",
                        alignItems: "flex-start",
                        fontSize: "13.5px",
                        lineHeight: 1.45,
                      }}
                    >
                      <span style={{ opacity: 0.65 }}>•</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => openApply(tier)}
                style={{
                  marginTop: "28px",
                  width: "100%",
                  height: "46px",
                  borderRadius: "6px",
                  border: "none",
                  background: isDark ? "#f2efe9" : "#242424",
                  color: isDark ? "#242424" : "#f2efe9",
                  fontSize: "14px",
                  fontWeight: 500,
                  cursor: "pointer",
                }}
              >
                Choose {tier.name}
              </button>
            </div>
          );
        })}
      </section>

      {/* Feature Comparison Matrix */}
      <section
        style={{
          padding: "0 24px 104px",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        <div
          style={{
            background: "#dfd7c9",
            borderRadius: "10px",
            padding: "40px 32px",
          }}
        >
          <div style={{ marginBottom: "28px" }}>
            <h2
              style={{
                fontFamily: "Aime, Georgia, serif",
                fontSize: "clamp(28px, 3vw, 42px)",
                fontWeight: 300,
                margin: 0,
                letterSpacing: "-0.02em",
              }}
            >
              App Feature Access by Tier
            </h2>
            <p style={{ marginTop: "8px", fontSize: "14px", color: "#57564f" }}>
              Every fellowship tier activates automatically inside your L-ARC Mobile App profile.
            </p>
          </div>

          <div style={{ overflowX: "auto" }}>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                fontSize: "14px",
                textAlign: "left",
              }}
            >
              <thead>
                <tr style={{ borderBottom: "1px solid rgba(36,36,36,0.16)" }}>
                  <th style={{ padding: "14px 12px", fontWeight: 500 }}>App Capability</th>
                  <th style={{ padding: "14px 12px", fontWeight: 500 }}>Silver (₹9,999)</th>
                  <th style={{ padding: "14px 12px", fontWeight: 500 }}>Gold (₹29,999)</th>
                  <th style={{ padding: "14px 12px", fontWeight: 500 }}>Diamond (₹49,999)</th>
                </tr>
              </thead>
              <tbody>
                {MATRIX_ROWS.map((row) => (
                  <tr key={row.feature} style={{ borderBottom: "1px solid rgba(36,36,36,0.08)" }}>
                    <td style={{ padding: "14px 12px", fontWeight: 500 }}>{row.feature}</td>
                    <td style={{ padding: "14px 12px", color: "#474747" }}>{row.silver}</td>
                    <td style={{ padding: "14px 12px", color: "#242424", fontWeight: 500 }}>{row.gold}</td>
                    <td style={{ padding: "14px 12px", color: "#242424", fontWeight: 500 }}>{row.diamond}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Application Modal */}
      {selectedTier && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(20, 19, 15, 0.55)",
            backdropFilter: "blur(6px)",
            zIndex: 1200,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
          }}
        >
          <div
            style={{
              width: "100%",
              maxWidth: "460px",
              background: "#f2efe9",
              borderRadius: "12px",
              padding: "32px",
              position: "relative",
              boxShadow: "0 28px 80px rgba(0,0,0,0.22)",
            }}
          >
            <button
              type="button"
              aria-label="Close"
              onClick={() => setSelectedTier(null)}
              style={{
                position: "absolute",
                top: "18px",
                right: "18px",
                background: "none",
                border: "none",
                fontSize: "20px",
                cursor: "pointer",
                color: "#242424",
              }}
            >
              ×
            </button>

            <div style={{ fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.1em", color: "#57564f" }}>
              {selectedTier.name} · {selectedTier.price}
            </div>
            <h3
              style={{
                fontFamily: "Aime, Georgia, serif",
                fontSize: "30px",
                fontWeight: 300,
                margin: "8px 0 8px",
              }}
            >
              Reserve your fellowship
            </h3>
            <p style={{ fontSize: "13.5px", color: "#57564f", lineHeight: 1.45, marginBottom: "20px" }}>
              Your selected plan unlocks {selectedTier.name} features inside the L-ARC Mobile App.
            </p>

            {successId ? (
              <div
                style={{
                  background: "#dfd7c9",
                  padding: "20px",
                  borderRadius: "8px",
                  fontSize: "14px",
                  lineHeight: 1.5,
                }}
              >
                <strong>Application recorded ({successId}).</strong>
                <br />
                Your {selectedTier.name} ({selectedTier.price}) request has been saved. Open the{" "}
                <Link href="/mobile-app" style={{ textDecoration: "underline", color: "#242424" }}>
                  L-ARC Mobile App
                </Link>{" "}
                or sign in to access your tier.
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
                  style={{
                    height: "44px",
                    padding: "0 14px",
                    background: "#fff",
                    border: "1px solid rgba(36,36,36,0.14)",
                    borderRadius: "4px",
                    fontSize: "14px",
                  }}
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  style={{
                    height: "44px",
                    padding: "0 14px",
                    background: "#fff",
                    border: "1px solid rgba(36,36,36,0.14)",
                    borderRadius: "4px",
                    fontSize: "14px",
                  }}
                />
                <textarea
                  rows={3}
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  placeholder="Primary learning or career goal (optional)"
                  style={{
                    padding: "12px 14px",
                    background: "#fff",
                    border: "1px solid rgba(36,36,36,0.14)",
                    borderRadius: "4px",
                    fontSize: "14px",
                    resize: "vertical",
                  }}
                />
                {error && (
                  <div style={{ fontSize: "12.5px", color: "#8b261d" }}>{error}</div>
                )}
                <button
                  type="submit"
                  disabled={submitting}
                  style={{
                    height: "46px",
                    background: "#242424",
                    color: "#f2efe9",
                    border: "none",
                    borderRadius: "6px",
                    fontSize: "14px",
                    fontWeight: 500,
                    cursor: "pointer",
                  }}
                >
                  {submitting ? "Submitting…" : `Apply for ${selectedTier.name}`}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
