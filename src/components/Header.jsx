import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import "../styles/header.css";

const LOGO = "/assets/logo.png";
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
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const cls = ["hdr", "glass", scrolled ? "scrolled" : ""].filter(Boolean).join(" ");

  return (
    <header className={cls}>
      <div className="wrap">
        <a className="logo" href="/" aria-label="White Giraffe home">
          <img src={LOGO} alt="White Giraffe Safaris and Adventures" />
        </a>

        <nav aria-label="Main">
          <ul id="site-menu" className={open ? "menu open" : "menu"}>
            {ITEMS.map((it) => (
              <li key={it.to}>
                <a href={it.to} className={pathname === it.to ? "on" : undefined} aria-current={pathname === it.to ? "page" : undefined}>
                  {it.label}
                </a>
              </li>
            ))}
            <li>
              <a href={VISIT.to} className={"nav-visit"}>{VISIT.label}</a>
            </li>
          </ul>
        </nav>

        <button
          type="button"
          className={open ? "hm-toggle open" : "hm-toggle"}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
