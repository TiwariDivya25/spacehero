"use client";

import { useState, useEffect } from "react";

const links = ["Product", "Docs", "Mission", "Community"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        padding: scrolled ? "12px 0" : "22px 0",
        background: scrolled
          ? "rgba(7,5,15,0.85)"
          : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(167,139,250,0.1)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-20 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 800,
            fontSize: "1.35rem",
            letterSpacing: "-0.02em",
            color: "#fff",
            textDecoration: "none",
          }}
        >
          SN
          <span
            style={{
              background: "linear-gradient(135deg, #a78bfa, #38bdf8)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            IB
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8 list-none">
          {links.map((l) => (
            <li key={l}>
              <a
                href="#"
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "0.875rem",
                  color: "rgba(255,255,255,0.55)",
                  textDecoration: "none",
                  letterSpacing: "0.01em",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLElement).style.color = "#fff")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.color =
                    "rgba(255,255,255,0.55)")
                }
              >
                {l}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <button
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "0.8rem",
            fontWeight: 500,
            letterSpacing: "0.04em",
            padding: "8px 20px",
            borderRadius: "999px",
            border: "1px solid rgba(167,139,250,0.35)",
            background: "rgba(167,139,250,0.1)",
            color: "#c4b5fd",
            cursor: "pointer",
            transition: "all 0.25s",
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget as HTMLElement;
            el.style.background = "rgba(167,139,250,0.2)";
            el.style.borderColor = "rgba(167,139,250,0.6)";
            el.style.color = "#fff";
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget as HTMLElement;
            el.style.background = "rgba(167,139,250,0.1)";
            el.style.borderColor = "rgba(167,139,250,0.35)";
            el.style.color = "#c4b5fd";
          }}
        >
          Get Access
        </button>
      </div>
    </nav>
  );
}
