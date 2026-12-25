import React from "react";
import { useNavigate } from "react-router-dom";
import Header from "./components/Header.jsx";
import FloatingWhatsApp from "./components/FloatingWhatsApp.jsx";
import InstallPrompt from "./components/InstallPrompt.jsx";

/* Shared frame for every page: header, page content and the floating WhatsApp button.
   Internal links (paths starting with /) use client-side navigation. */
export default function Layout({ children }) {
  const navigate = useNavigate();
  const onClick = (e) => {
    const a = e.target.closest("a");
    if (!a) return;
    const href = a.getAttribute("href") || "";
    if (href.startsWith("/") && !a.target) {
      e.preventDefault();
      navigate(href);
      window.scrollTo(0, 0);
    }
  };
  return (
    <div className="site-shell" onClick={onClick}>
      <Header />
      {children}
      <FloatingWhatsApp />
      <InstallPrompt />
    </div>
  );
}
