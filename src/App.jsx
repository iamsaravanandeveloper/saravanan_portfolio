import { useEffect } from "react";
import { LazyMotion, domAnimation } from "motion/react";
import Navbar from "./components/Navbar";
import ScrollProgress from "./components/ScrollProgress";
import About from "./sections/About";
import Contact from "./sections/Contact";
import Education from "./sections/Education";
import Experience from "./sections/Experience";
import Hero from "./sections/Hero";
import Learning from "./sections/Learning";
import Skills from "./sections/Skills";

export default function App() {
  useEffect(() => {
    const scrollToCurrentHash = () => {
      const id = window.location.hash.replace("#", "");

      if (!id) {
        return;
      }

      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          document.getElementById(id)?.scrollIntoView({
            block: "start",
            behavior: "auto",
          });
        });
      });
    };

    scrollToCurrentHash();
    window.addEventListener("hashchange", scrollToCurrentHash);

    return () => {
      window.removeEventListener("hashchange", scrollToCurrentHash);
    };
  }, []);

  return (
    <LazyMotion features={domAnimation}>
      <div className="app-shell">
        <ScrollProgress />
        <div className="ambient ambient-one" aria-hidden="true" />
        <div className="ambient ambient-two" aria-hidden="true" />
        <div className="grid-overlay" aria-hidden="true" />

        <Navbar />

        <main>
          <Hero />
          <About />
          <Experience />
          <Skills />
          <Learning />
          <Education />
          <Contact />
        </main>

        <footer className="site-footer">
          <p>Designed and built by Saravanan E S</p>
          <span>Java · Spring Boot · React.js · PostgreSQL</span>
        </footer>
      </div>
    </LazyMotion>
  );
}
