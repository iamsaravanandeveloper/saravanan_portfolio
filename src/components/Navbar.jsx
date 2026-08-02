import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronRight, Menu, X } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import { navItems } from "../data/portfolioData";
// import ThemeToggle from "./ThemeToggle";

function getHashSection() {
  const id = window.location.hash.replace("#", "");
  return navItems.some((item) => item.href === `#${id}`) ? id : "home";
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(getHashSection);
  const tickingRef = useRef(false);

  const updateActiveSection = useCallback(() => {
    const marker = window.scrollY + window.innerHeight * 0.34;
    let current = "home";

    navItems.forEach((item) => {
      const section = document.querySelector(item.href);

      if (section && section.offsetTop <= marker) {
        current = section.id;
      }
    });

    setActiveSection(current);
    tickingRef.current = false;
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (tickingRef.current) {
        return;
      }

      tickingRef.current = true;
      window.requestAnimationFrame(updateActiveSection);
    };

    const scrollToCurrentHash = () => {
      const hashId = window.location.hash.replace("#", "");

      if (!hashId) {
        updateActiveSection();
        return;
      }

      const target = document.getElementById(hashId);

      if (target) {
        setActiveSection(hashId);
        window.requestAnimationFrame(() => {
          target.scrollIntoView({ block: "start", behavior: "auto" });
        });
      }
    };

    const firstPass = window.setTimeout(scrollToCurrentHash, 40);
    const secondPass = window.setTimeout(scrollToCurrentHash, 300);

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    window.addEventListener("hashchange", scrollToCurrentHash);

    return () => {
      window.clearTimeout(firstPass);
      window.clearTimeout(secondPass);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      window.removeEventListener("hashchange", scrollToCurrentHash);
    };
  }, [updateActiveSection]);

  const navigateTo = (event, href) => {
    event.preventDefault();

    const id = href.slice(1);
    const target = document.getElementById(id);

    if (!target) {
      return;
    }

    window.history.pushState(null, "", href);
    setActiveSection(id);
    setMobileOpen(false);
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header className="site-header">
      <nav className="nav-container" aria-label="Primary navigation">
        <a
          className="brand"
          href="#home"
          onClick={(event) => navigateTo(event, "#home")}
        >
          <span className="brand-mark">S</span>
          <span className="brand-name">
            Saravanan E S
          </span>
        </a>

        <div className="desktop-navigation">
          {navItems.map((item) => {
            const id = item.href.slice(1);

            return (
              <a
                key={item.href}
                className={activeSection === id ? "active" : ""}
                href={item.href}
                onClick={(event) => navigateTo(event, item.href)}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        <div className="navigation-actions">
          {/* <ThemeToggle /> */}

          <button
            className="icon-button mobile-menu-button"
            type="button"
            onClick={() => setMobileOpen((current) => !current)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen ? (
          <m.div
            className="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(event) => navigateTo(event, item.href)}
              >
                {item.label}
                <ChevronRight size={16} />
              </a>
            ))}
          </m.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
