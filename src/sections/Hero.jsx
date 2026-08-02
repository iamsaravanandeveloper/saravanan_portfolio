import { useEffect, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import {
  ArrowDown,
  Code2,
  Download,
  ExternalLink,
  MapPin,
} from "lucide-react";
import { heroMetrics, rotatingRoles } from "../data/portfolioData";

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setRoleIndex((current) => (current + 1) % rotatingRoles.length);
    }, 3100);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <section className="hero section" id="home">
      <div className="hero-copy-column">
        <m.div
          className="availability-badge"
          initial={{ opacity: 0, y: reduceMotion ? 0 : -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.42 }}
        >
          <span className="availability-dot" />
          <MapPin size={14} />
          Software Developer · Chennai, Tamil Nadu
        </m.div>

        <m.p
          className="hero-eyebrow"
          initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.44, delay: 0.05 }}
        >
          HELLO, I AM
        </m.p>

        <m.h1
          className="hero-name"
          initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.54, delay: 0.1 }}
        >
          <span className="hero-name-primary">Saravanan</span>
          <span className="hero-name-accent">E S</span>
        </m.h1>

        <div className="role-switcher" aria-live="polite">
          <span>I specialize as a</span>

          <AnimatePresence mode="wait">
            <m.strong
              key={rotatingRoles[roleIndex]}
              initial={{ opacity: 0, y: reduceMotion ? 0 : 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduceMotion ? 0 : -10 }}
              transition={{ duration: reduceMotion ? 0 : 0.28 }}
            >
              {rotatingRoles[roleIndex]}
            </m.strong>
          </AnimatePresence>
        </div>

        <m.p
          className="hero-description"
          initial={{ opacity: 0, y: reduceMotion ? 0 : 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.54, delay: 0.18 }}
        >
          I build enterprise applications with Java, Spring Boot, React.js,
          PostgreSQL and REST APIs, turning complex business workflows into
          dependable and maintainable software.
        </m.p>

        <m.div
          className="hero-actions"
          initial={{ opacity: 0, y: reduceMotion ? 0 : 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.54, delay: 0.25 }}
        >
          <a className="button primary-button" href="#experience">
            View my work
            <ArrowDown size={17} />
          </a>

          <a
            className="button secondary-button"
            href="https://github.com/iamsaravanandeveloper"
            target="_blank"
            rel="noreferrer"
          >
            <Code2 size={18} />
            GitHub
            <ExternalLink size={14} />
          </a>

          <a
            className="button secondary-button"
            href="/Saravanan_ES_Resume.pdf"
            download
          >
            <Download size={18} />
            Resume
          </a>
        </m.div>

        <m.div
          className="hero-metrics"
          initial={{ opacity: 0, y: reduceMotion ? 0 : 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.54, delay: 0.32 }}
        >
          {heroMetrics.map((metric) => (
            <div key={metric.label}>
              <strong>{metric.value}</strong>
              <span>{metric.label}</span>
            </div>
          ))}
        </m.div>
      </div>

      <m.div
        className="hero-visual-column"
        initial={{ opacity: 0, x: reduceMotion ? 0 : 24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.66, delay: 0.14 }}
      >
        <div className="visual-composition">
          <div className="visual-backdrop" aria-hidden="true" />

          <div className="ambient-code-snippet" aria-hidden="true">
            <pre>
              <code>
                <span className="ambient-keyword">public class</span>{" "}
                <span className="ambient-type">Saravanan</span> {"{"}
                {"\n  "}
                <span className="ambient-keyword">private</span>{" "}
                <span className="ambient-type">String</span> role =
                {"\n    "}
                <span className="ambient-string">"Software Developer"</span>;
                {"\n  "}
                <span className="ambient-keyword">private</span>{" "}
                <span className="ambient-type">String</span>[] stack = {"{"}
                {"\n    "}
                <span className="ambient-string">"Java"</span>,
                {"\n    "}
                <span className="ambient-string">"Spring Boot"</span>,
                {"\n    "}
                <span className="ambient-string">"React.js"</span>,
                {"\n    "}
                <span className="ambient-string">"PostgreSQL"</span>,
                {"\n    "}
                <span className="ambient-string">"REST APIs"</span>
                {"\n  };"}
                {"\n\n  "}
                <span className="ambient-keyword">public</span>{" "}
                <span className="ambient-type">String</span> build() {"{"}
                {"\n    "}
                <span className="ambient-keyword">return</span>{" "}
                <span className="ambient-string">
                  "Clean Code. Scalable Impact."
                </span>;
                {"\n  }"}
                {"\n}"}
              </code>
            </pre>
            {/* <span className="ambient-code-cursor" /> */}
          </div>

          <div className="portrait-shell">
            <img
              className="profile-image"
              src="/images/profile-hero.webp"
              alt="Saravanan E S"
              width="720"
              height="986"
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
          </div>

        </div>
      </m.div>
    </section>
  );
}
