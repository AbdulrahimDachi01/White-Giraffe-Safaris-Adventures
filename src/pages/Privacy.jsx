import React from "react";
import "../styles/extras.css";
import Footer from "../components/Footer.jsx";
import { usePage } from "../usePage.js";
import homeCss from "../styles/home.css?raw";
import policyCss from "../styles/policy.css?raw";

// the Home page styles give the navigation and footer their exact sizes and layout; the policy styles follow
const css = homeCss + "\n" + policyCss;

export default function Privacy() {
  usePage({ css, script: "", title: "Privacy Policy | White Giraffe Safaris & Adventures" });
  async function downloadPolicy(e) {
    e.preventDefault();
    const url = "/docs/booking-cancellation-policy.pdf";
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error("not found");
      const blob = await res.blob();
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "Booking-and-Cancellation-Policy.pdf";
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(link.href), 4000);
    } catch (err) {
      window.location.href = url;
    }
  }
  return (
    <>
      <main className={"pol"}><section className={"pol-hero"} style={{backgroundImage: "linear-gradient(180deg, rgba(20,42,32,.80), rgba(20,42,32,.92)), url(/assets/afcon/privacy-policy.webp)", backgroundSize: "cover", backgroundPosition: "center"}}><p className={"pol-eyebrow"}>Your privacy</p><h1>Privacy Policy</h1><p className={"pol-lead"}>How White Giraffe Safaris &amp; Adventures collects, uses and protects your personal information.</p><p className={"pol-date"}>Last updated: 25 December 2026</p></section><div className={"pol-wrap"}><section className={"pol-intro"}><h2>Your information, handled with care</h2><p>This page explains what personal information we collect through this website and how we use it. Please read it before you send us a request.</p></section><section className={"pol-card"}><header><span className={"pol-num"}>01</span><h2>Who we are</h2></header><p>White Giraffe Safaris & Adventures is a licensed travel company based in Stone Town, Zanzibar. You can reach us at whitegirraffesafaris@gmail.com or on WhatsApp at +255 693 067 599.</p></section><section className={"pol-card"}><header><span className={"pol-num"}>02</span><h2>Information we collect</h2></header><p>When you send a trip request, we collect the details you give us: your name, email address, phone or WhatsApp number, country, travel dates, number of travellers, the destinations you are interested in, and any message you write.</p></section><section className={"pol-card"}><header><span className={"pol-num"}>03</span><h2>How we use your information</h2></header><p>We use these details to prepare your quotation, confirm and manage your booking, arrange transfers, guides and accommodation, and communicate with you about your trip. We also keep records that the law requires for tax and accounting.</p></section><section className={"pol-card"}><header><span className={"pol-num"}>04</span><h2>Who we share it with</h2></header><p>We share only what a supplier needs to deliver your trip, such as hotels, national parks, drivers and guides. We do not sell your personal information, and we do not share it for advertising.</p></section><section className={"pol-card"}><header><span className={"pol-num"}>05</span><h2>Payments</h2></header><p>This website does not store your card or bank details. Payments are arranged directly with our team.</p></section><section className={"pol-card"}><header><span className={"pol-num"}>06</span><h2>Storage on your device</h2></header><p>The website keeps small settings on your device, for example to remember that you dismissed the app install banner, and keeps copies of pages so they open faster and work offline.</p></section><section className={"pol-card"}><header><span className={"pol-num"}>07</span><h2>How long we keep it</h2></header><p>We keep booking records for as long as needed to serve you and to meet legal obligations. You can ask us to delete other information at any time.</p></section><section className={"pol-card"}><header><span className={"pol-num"}>08</span><h2>Your rights</h2></header><p>You may ask us to see, correct or delete the personal information we hold about you. Contact us at whitegirraffesafaris@gmail.com and we will respond.</p></section><section className={"pol-card"}><header><span className={"pol-num"}>09</span><h2>Security</h2></header><p>We take reasonable steps to protect your information. No internet transmission is completely secure, so please share only what is needed for your enquiry.</p></section><section className={"pol-card"}><header><span className={"pol-num"}>10</span><h2>Changes to this policy</h2></header><p>We may update this policy from time to time. The date at the top of the page shows when it was last changed.</p></section></div></main><Footer />
    </>
  );
}

