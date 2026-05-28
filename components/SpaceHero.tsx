"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";

const AstronautCanvas = dynamic(() => import("./AstronautCanvas"), {
  ssr: false,
});

const CHIPS = [
  {
    label: "Orbital sync",
    icon: "🛰️",
    top: "18%",
    right: "32%",
    mx: 12,
    my: 8,
  },
  {
    label: "Deep space",
    icon: "🌌",
    top: "70%",
    right: "36%",
    mx: -8,
    my: 12,
  },
  {
    label: "Zero-G ready",
    icon: "⚡",
    top: "28%",
    right: "6%",
    mx: 6,
    my: -10,
  },
  {
    label: "Mission live",
    icon: "🔴",
    top: "52%",
    right: "4%",
    mx: 10,
    my: 6,
  },
];

const STATS = [
  { num: "12K+", label: "Explorers" },
  { num: "99.9%", label: "Uptime" },
  { num: "∞", label: "Possibilities" },
];

export default function SpaceHero() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) =>
      setMouse({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      });

    window.addEventListener("mousemove", onMove);

    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  const px = (mx: number, my: number, dur = "0.6s") => ({
    transform: `translate(${mouse.x * mx}px, ${mouse.y * my}px)`,
    transition: `transform ${dur} cubic-bezier(0.25,0.46,0.45,0.94)`,
  });

  return (
    <section
      style={{
        position: "relative",
        minHeight: "100vh",
        width: "100%",
        overflow: "hidden",
        background: "#07050f",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Background blobs */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex: 0,
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 640,
            height: 640,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(167,139,250,0.28) 0%, transparent 70%)",
            top: "-10%",
            left: "-8%",
            filter: "blur(90px)",
            ...px(-18, -12, "0.7s"),
          }}
        />

        <div
          style={{
            position: "absolute",
            width: 520,
            height: 520,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(56,189,248,0.22) 0%, transparent 70%)",
            bottom: "4%",
            right: "4%",
            filter: "blur(80px)",
            ...px(14, 10, "0.9s"),
          }}
        />

        <div
          style={{
            position: "absolute",
            width: 360,
            height: 360,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(249,168,212,0.18) 0%, transparent 70%)",
            top: "38%",
            left: "42%",
            filter: "blur(70px)",
            ...px(8, 8, "1.1s"),
          }}
        />
      </div>

      {/* Dot grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          zIndex: 0,
          backgroundImage:
            "radial-gradient(circle, rgba(167,139,250,0.2) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          opacity: 0.5,
        }}
      />

      {/* Main layout */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          display: "flex",
          alignItems: "stretch",
          minHeight: "100vh",
          width: "100%",
        }}
      >
        {/* LEFT */}
        <div
          style={{
            flex: "0 0 50%",
            maxWidth: "50%",
            display: "flex",
            alignItems: "center",
            padding: "7rem 2.5rem 4rem 5rem",
            boxSizing: "border-box",
          }}
          className="hero-left"
        >
          <div style={{ ...px(-6, -4, "0.5s"), width: "100%" }}>
            {/* Eyebrow */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "6px 16px",
                borderRadius: 999,
                marginBottom: 20,
                border: "1px solid rgba(167,139,250,0.3)",
                background: "rgba(167,139,250,0.08)",
              }}
            >
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: "#a78bfa",
                  boxShadow: "0 0 8px #a78bfa",
                  display: "inline-block",
                }}
              />

              <span
                style={{
                  fontSize: 10,
                  letterSpacing: "0.18em",
                  color: "#c4b5fd",
                  textTransform: "uppercase",
                  fontFamily: "'DM Sans', sans-serif",
                }}
              >
                Space-Grade Technology
              </span>
            </div>

            {/* Headline */}
            <h1
              style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: "clamp(2.4rem, 4.2vw, 4rem)",
                fontWeight: 800,
                lineHeight: 1.04,
                letterSpacing: "-0.025em",
                color: "#fff",
                margin: "0 0 16px",
              }}
            >
              Navigate the
              <span
                style={{
                  display: "block",
                  background:
                    "linear-gradient(120deg, #a78bfa 0%, #38bdf8 45%, #fda4af 100%)",
                  backgroundSize: "200% auto",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  animation: "shimmer 4s linear infinite",
                }}
              >
                Unknown.
              </span>
              Build the Future.
            </h1>

            {/* Body */}
            <p
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "1.05rem",
                lineHeight: 1.75,
                color: "rgba(255,255,255,0.52)",
                maxWidth: 420,
                margin: "0 0 36px",
              }}
            >
              SNIB puts mission-critical tools in your hands —
              precision-engineered for explorers who push boundaries and build
              what never existed before.
            </p>

            {/* Buttons */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 12,
                marginBottom: 44,
              }}
            >
              <button
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "12px 26px",
                  borderRadius: 999,
                  background:
                    "linear-gradient(135deg, #a78bfa, #818cf8)",
                  color: "#fff",
                  fontSize: "0.875rem",
                  fontWeight: 500,
                  border: "none",
                  cursor: "pointer",
                  fontFamily: "'DM Sans', sans-serif",
                  boxShadow: "0 0 30px rgba(167,139,250,0.38)",
                }}
              >
                Launch Mission <span>→</span>
              </button>

              <button
                style={{
                  padding: "12px 26px",
                  borderRadius: 999,
                  background: "rgba(255,255,255,0.04)",
                  color: "rgba(255,255,255,0.65)",
                  fontSize: "0.875rem",
                  border: "1px solid rgba(255,255,255,0.14)",
                  cursor: "pointer",
                  fontFamily: "'DM Sans', sans-serif",
                }}
              >
                Explore Docs
              </button>
            </div>

            {/* Stats */}
            <div style={{ display: "flex", gap: 36 }}>
              {STATS.map(({ num, label }) => (
                <div key={label}>
                  <div
                    style={{
                      fontFamily: "'Syne', sans-serif",
                      fontSize: "1.5rem",
                      fontWeight: 700,
                      color: "#fff",
                    }}
                  >
                    {num}
                  </div>

                  <div
                    style={{
                      fontSize: "0.7rem",
                      color: "rgba(255,255,255,0.38)",
                      letterSpacing: "0.1em",
                      marginTop: 3,
                      fontFamily: "'DM Sans', sans-serif",
                    }}
                  >
                    {label.toUpperCase()}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div
          style={{
            flex: "0 0 50%",
            maxWidth: "50%",
            position: "relative",
            minHeight: "100vh",
          }}
        >
          <AstronautCanvas mouseX={mouse.x} mouseY={mouse.y} />
        </div>
      </div>

      {/* Floating chips */}
      {CHIPS.map(({ label, icon, top, right, mx, my }, i) => (
        <div
          key={label}
          style={{
            position: "absolute",
            top,
            right,
            zIndex: 10,
            pointerEvents: "none",
            display: "flex",
            alignItems: "center",
            gap: 6,
            padding: "6px 14px",
            borderRadius: 999,
            fontSize: "0.7rem",
            color: "rgba(255,255,255,0.78)",
            border: "1px solid rgba(255,255,255,0.1)",
            background: "rgba(10,8,20,0.55)",
            backdropFilter: "blur(14px)",
            fontFamily: "'DM Sans', sans-serif",
            animation: `chipFade 0.5s ease ${i * 120}ms both`,
            ...px(mx, my, `${0.55 + i * 0.08}s`),
          }}
        >
          <span style={{ fontSize: "0.85rem" }}>{icon}</span>
          {label}
        </div>
      ))}

      {/* Mobile */}
      <style>{`
        @media (max-width: 768px) {
          .hero-left {
            flex: unset !important;
            max-width: 100% !important;
            padding: 6rem 1.5rem 2rem !important;
          }

          .hero-left + div {
            flex: unset !important;
            max-width: 100% !important;
            min-height: 380px !important;
          }

          section > div[style*="flex"] {
            flex-direction: column !important;
          }
        }
      `}</style>
    </section>
  );
}