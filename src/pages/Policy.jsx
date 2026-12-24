import React from "react";
import "../styles/extras.css";
import Footer from "../components/Footer.jsx";
import { usePage } from "../usePage.js";
import homeCss from "../styles/home.css?raw";
import policyCss from "../styles/policy.css?raw";

// the Home page styles give the navigation and footer their exact sizes and layout; the policy styles follow
const css = homeCss + "\n" + policyCss;

export default function Policy() {
  usePage({ css, script: "", title: "Booking & Cancellation Policy | White Giraffe Safaris & Adventures" });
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
      <main className={"pol"}>
        <section className={"pol-hero"} style={{backgroundImage: "linear-gradient(180deg, rgba(20,42,32,.80), rgba(20,42,32,.92)), url(/assets/hotel-policy.webp)", backgroundSize: "cover", backgroundPosition: "center"}}>
          <p className={"pol-eyebrow"}>Travel Information</p>
          <h1>Booking &amp; Cancellation Policy</h1>
          <p className={"pol-lead"}>Summary policy attachment for client quotes and invoices.</p>
          <p className={"pol-date"}>Effective Date: 25 December 2026</p>
          <a className={"pol-btn"} href={"/docs/booking-cancellation-policy.pdf"} download={"Booking-and-Cancellation-Policy.pdf"} onClick={downloadPolicy}>Download Full Policy PDF</a>
        </section>

        <div className={"pol-wrap"}>
          <section className={"pol-intro"}><div className={"pol-intro-text"}>
            <h2>Please read these terms before you book</h2>
            <p>Your booking is an agreement between you and White Giraffe Safaris &amp; Adventures. These terms explain how payments work, what changes and cancellations cost, and what is required of you before you travel. Reviewing them now helps avoid surprises later, and they apply to every quote and invoice we issue.</p>
          </div></section>

          <section className={"pol-payments"} aria-label="Payment summary">
            <article className={"pol-stat"}>
              <span className={"pol-pct"}>30%</span>
              <h3>Deposit to confirm</h3>
              <p>A non-refundable deposit is required on booking confirmation to secure your reservations.</p>
            </article>
            <article className={"pol-stat"}>
              <span className={"pol-pct"}>70%</span>
              <h3>Final balance</h3>
              <p>The remaining balance is due no later than 30 days before departure.</p>
            </article>
            <article className={"pol-stat"}>
              <span className={"pol-pct"}>100%</span>
              <h3>Booked within 30 days</h3>
              <p>Bookings made within 30 days of departure require full payment on confirmation.</p>
            </article>
          </section>

          <section className={"pol-card"} id={"confirmation"}>
            <header><span className={"pol-num"}>01</span><h2>Confirmation &amp; Payment</h2></header>
            <p><strong>Deposit:</strong> A 30% non-refundable deposit is required upon booking confirmation to secure reservations.</p>
            <p><strong>Final Balance:</strong> The remaining 70% balance is due no later than 30 days prior to departure. Bookings made within 30 days of departure require 100% payment upon confirmation.</p>
            <p><strong>Currency &amp; Fees:</strong> All rates are quoted in USD (or local equivalent). Client bears all bank transfer and currency conversion fees.</p>
          </section>

          <section className={"pol-card"} id={"pricing"}>
            <header><span className={"pol-num"}>02</span><h2>Pricing &amp; Surcharges</h2></header>
            <p>Quoted prices are subject to availability until the deposit clears. Once confirmed, rates are locked unless altered by unforeseen government tax increases, national park conservation fee adjustments, or aviation fuel surcharges.</p>
            <p>International flights, visas, travel insurance, tips, and personal expenses are excluded unless explicitly itemized on your quote or invoice.</p>
          </section>

          <section className={"pol-card"} id={"amendments"}>
            <header><span className={"pol-num"}>03</span><h2>Client Amendments</h2></header>
            <p><strong>Date/Itinerary Changes:</strong> Requests made more than 30 days before departure are subject to availability, a $50 administrative fee, and any third-party supplier rebooking fees. Changes within 30 days of departure are treated as a cancellation and rebooking.</p>
            <p><strong>Name Substitutions:</strong> Permitted up to 14 days prior to departure, subject to third-party name-change fees (e.g., domestic flight tickets).</p>
          </section>

          <section className={"pol-card"} id={"cancellation"}>
            <header><span className={"pol-num"}>04</span><h2>Client Cancellation Schedule</h2></header>
            <p>All cancellations must be submitted in writing. Fees are calculated as a percentage of the total package cost.</p>
            <div className={"pol-table-wrap"}>
              <table className={"pol-table"}>
                <thead>
                  <tr><th scope={"col"}>Notice prior to departure</th><th scope={"col"}>Cancellation fee</th></tr>
                </thead>
                <tbody>
                  <tr><td data-label={"Notice prior to departure"}>More than 60 days</td><td data-label={"Cancellation fee"}>30% (Loss of initial deposit)</td></tr>
                  <tr><td data-label={"Notice prior to departure"}>31 to 60 days</td><td data-label={"Cancellation fee"}>50% of total tour cost</td></tr>
                  <tr><td data-label={"Notice prior to departure"}>15 to 30 days</td><td data-label={"Cancellation fee"}>75% of total tour cost</td></tr>
                  <tr><td data-label={"Notice prior to departure"}>14 days or less / No-Show</td><td data-label={"Cancellation fee"}>100% of total tour cost (No refund)</td></tr>
                </tbody>
              </table>
            </div>
            <p><strong>Non-Refundable Items:</strong> Scheduled domestic flights, special permits, and peak-season lodge commitments may be 100% non-refundable upon booking regardless of cancellation timing.</p>
            <p><strong>Unused Services:</strong> No refunds are issued for unused accommodations, meals, park entries, or activities once travel has commenced.</p>
          </section>

          <section className={"pol-card"} id={"company"}>
            <header><span className={"pol-num"}>05</span><h2>Company Changes &amp; Force Majeure</h2></header>
            <p>We reserve the right to substitute accommodations or adjust routing of equal or greater standard due to weather, road conditions, or safety. If we cancel a tour (excluding Force Majeure), you will receive a 100% refund of funds paid to us.</p>
            <p>For Force Majeure events (natural disasters, pandemics, civil unrest, border closures), we will work with suppliers to provide a future travel credit or partial refund less unrecoverable supplier costs.</p>
          </section>

          <section className={"pol-card"} id={"insurance"}>
            <header><span className={"pol-num"}>06</span><h2>Insurance &amp; Travel Documents</h2></header>
            <p><strong>Mandatory Coverage:</strong> Comprehensive travel, medical, evacuation, and cancellation insurance is mandatory for all guests.</p>
            <p><strong>Documentation:</strong> Guests are responsible for holding valid passports (6+ months validity), visas, and required vaccination certificates. Denied entry is treated as a client cancellation.</p>
          </section>

          <section className={"pol-card pol-ack"} id={"acknowledgment"}>
            <header><span className={"pol-num"}>07</span><h2>Client Acknowledgment</h2></header>
            <div className={"pol-ack-row"}><div><p>By paying the booking deposit, the client acknowledges and agrees to these summary terms and the full Booking &amp; Cancellation Policy.</p></div><figure className={"pol-ack-photo"}><img src={"/assets/policy-magnifier.webp"} srcSet={"/assets/policy-magnifier-sm.webp 640w, /assets/policy-magnifier.webp 1000w"} sizes={"(max-width: 760px) 100vw, 420px"} alt={"A magnifying glass over the word POLICY"} width={"1000"} height={"667"} loading={"lazy"} decoding={"async"} /></figure></div>
          </section>

          <div className={"pol-foot"}>
            <a className={"pol-btn"} href={"/docs/booking-cancellation-policy.pdf"} download={"Booking-and-Cancellation-Policy.pdf"} onClick={downloadPolicy}>Download Full Policy PDF</a>
            <a className={"pol-back"} href={"/enquiry"}>Go to the request form</a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
