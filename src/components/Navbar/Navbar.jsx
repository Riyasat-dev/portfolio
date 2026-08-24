import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_LINKS } from "../../data/site";
import { useScrolled } from "../../hooks/useScrolled";
import "./Navbar.css";

export default function Navbar() {
  const scrolled = useScrolled(30);
  const [open, setOpen] = useState(false);

  const handleMobileLink = (e, href) => {
    e.preventDefault();

    setOpen(false);

    const target = document.querySelector(href);

    if (target) {
      setTimeout(() => {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 150);
    }
  };

  return (
    <header className={`navbar ${scrolled ? "is-scrolled" : ""}`}>
      <div className="container navbar-inner">
        {/* LOGO */}
        <a
          href="#home"
          className="navbar-brand"
          onClick={(e) => handleMobileLink(e, "#home")}
        >
          <span className="navbar-logo">RA</span>
          <span className="navbar-name">Riyasat Ali</span>
        </a>

        {/* DESKTOP NAV */}
        <nav className="navbar-links" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        {/* ACTIONS */}
        <div className="navbar-actions">
          <a href="#contact" className="btn btn-primary navbar-cta">
            Let&apos;s Talk
          </a>

          {/* MOBILE TOGGLE */}
          <button
            type="button"
            className="navbar-toggle"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            className="navbar-mobile"
            initial={{
              opacity: 0,
              y: -10,
              height: 0,
            }}
            animate={{
              opacity: 1,
              y: 0,
              height: "auto",
            }}
            exit={{
              opacity: 0,
              y: -10,
              height: 0,
            }}
            transition={{
              duration: 0.25,
              ease: "easeInOut",
            }}
            aria-label="Mobile navigation"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleMobileLink(e, link.href)}
              >
                {link.label}
              </a>
            ))}

            <a
              href="#contact"
              className="btn btn-primary"
              onClick={(e) => handleMobileLink(e, "#contact")}
            >
              Let&apos;s Talk
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
