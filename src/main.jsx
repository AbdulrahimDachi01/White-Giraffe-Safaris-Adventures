import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./Layout.jsx";
import QRCode from "qrcode";

// draws the booking QR code on the receipt
window.wgMakeQR = (text, el) => {
  QRCode.toDataURL(text, { width: 220, margin: 1, errorCorrectionLevel: "M", color: { dark: "#2B2B2B", light: "#FFFFFF" } })
    .then((url) => { el.innerHTML = '<img src="' + url + '" alt="Booking QR code" />'; })
    .catch(() => {});
};

const OFFLINE_RETURN_KEY = "wg-offline-return-to";
let wasOnline = navigator.onLine;

document.documentElement.dataset.connection = navigator.onLine ? "online" : "offline";

window.addEventListener("offline", () => {
  document.documentElement.dataset.connection = "offline";
  if (!wasOnline) return;
  wasOnline = false;
  if (window.location.pathname === "/offline.html") return;

  try {
    sessionStorage.setItem(
      OFFLINE_RETURN_KEY,
      `${window.location.pathname}${window.location.search}${window.location.hash}`,
    );
  } catch (error) {
    console.warn("Could not preserve the current page for offline retry.", error);
  }

  window.location.replace("/offline.html");
});

window.addEventListener("online", () => {
  wasOnline = true;
  document.documentElement.dataset.connection = "online";
});

if ("serviceWorker" in navigator && import.meta.env.PROD) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("/service-worker.js", { scope: "/" })
      .catch((error) => console.error("Service worker registration failed.", error));
  });
}
import { lazy, Suspense } from "react";
const Home = lazy(() => import("./pages/Home.jsx"));
const Destinations = lazy(() => import("./pages/Destinations.jsx"));
const Safaris = lazy(() => import("./pages/Safaris.jsx"));
const Activities = lazy(() => import("./pages/Activities.jsx"));
const About = lazy(() => import("./pages/About.jsx"));
const Packages = lazy(() => import("./pages/Packages.jsx"));
const Enquiry = lazy(() => import("./pages/Enquiry.jsx"));
const Policy = lazy(() => import("./pages/Policy.jsx"));
const Privacy = lazy(() => import("./pages/Privacy.jsx"));

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Layout>
      <Suspense fallback={null}><Routes>
        <Route path="/" element={<Home />} />
        <Route path="/destinations" element={<Destinations />} />
        <Route path="/safaris" element={<Safaris />} />
        <Route path="/activities" element={<Activities />} />
        <Route path="/about" element={<About />} />
        <Route path="/packages" element={<Packages />} />
        <Route path="/enquiry" element={<Enquiry />} />
        <Route path="/policy" element={<Policy />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="*" element={<Home />} />
      </Routes></Suspense>
    </Layout>
  </BrowserRouter>
);
