import React, { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import "../styles/header.css";

const LOGO = "/assets/logo.png";
const MENU_ID = "site-menu";
const ITEMS = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Destinations", to: "/destinations" },
  { label: "Safaris & Tours", to: "/safaris" },
  { label: "Activities", to: "/activities" },
  { label: "Packages", to: "/packages" },
];
const VISIT = { label: "Visit us", to: "/enquiry" };

export default function Header() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const navRef = useRef(null);
  const toggleRef = useRef(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return undefined;

    const bodyOverflow = document.body.style.overflow;
    const documentOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const onPointerDown = (event) => {
      if (
        !navRef.current?.contains(event.target) &&
        !toggleRef.current?.contains(event.target)
      ) {
        setOpen(false);
      }
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth > 1024) setOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = bodyOverflow;
      document.documentElement.style.overflow = documentOverflow;
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a className="site-header__logo" href="/" aria-label="White Giraffe home" onClick={() => setOpen(false)}>
          <img src={LOGO} alt="White Giraffe Safaris and Adventures" />
        </a>

        <nav className="site-nav" aria-label="Main navigation" ref={navRef}>
          <ul id={MENU_ID} className={open ? "site-nav__list is-open" : "site-nav__list"}>
            {ITEMS.map((it) => (
              <li key={it.to}>
                <a
                  href={it.to}
                  className={pathname === it.to ? "site-nav__link is-current" : "site-nav__link"}
                  aria-current={pathname === it.to ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {it.label}
                </a>
              </li>
            ))}
            <li>
              <a href={VISIT.to} className="site-nav__link site-nav__visit" onClick={() => setOpen(false)}>
                {VISIT.label}
              </a>
            </li>
          </ul>
        </nav>

        <button
          type="button"
          ref={toggleRef}
          className={open ? "site-nav__toggle is-open" : "site-nav__toggle"}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls={MENU_ID}
          onClick={() => setOpen((o) => !o)}
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
