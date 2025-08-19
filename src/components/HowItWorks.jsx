import { useState } from "react";
import "./HowItWorks.css";

export default function HowItWorks() {
  const [active, setActive] = useState("customer");

  const GROUPS = {
    customer: {
      steps: [
        "Sign Up",
        "Request",
        "Pay to Escrow",
        "Track Execution",
        "Complete and Review"
      ],
      img: "/assets/usericons/customer.jpg",
      benefits: [
        "Access to verified Builders – vetted & tried.",
        "1500+ service providers in one place.",
        "Secure escrow – milestone based payments.",
        "Quality assurance – reviewed by peers.",
        "Online tracking – monitor progress easily."
      ]
    },
    builder: {
      steps: [
        "Sign up & Set Profile.",
        "Receive Requests.",
        "Bid and win.",
        "Job Execution Updates.",
        "Get Paid and Reviewed."
      ],
      img: "/assets/usericons/Builder.jpg",
      benefits: [
        "More jobs – direct access to projects.",
        "Fair pay – transparent milestones.",
        "Skill growth – apprenticeships & upskilling.",
        "Team collaboration tools.",
        "Fast, secure payments."
      ]
    }
  };

  return (
    <section id="how-it-works" className="hiw">
      <div className="container">
        {/* Header */}
        <header className="hiw-header">
          <h2
            onClick={() =>
              document
                .getElementById("how-it-works")
                .scrollIntoView({ behavior: "smooth" })
            }
          >
            How It Works
          </h2>
          <i className="fa-solid fa-arrow-down-short-wide hiw-caret"></i>
        </header>

        <p className="hiw-sub">
          Seamlessly connect with fundis, professionals, contractors, and
          hardware in just a few steps.
        </p>

        {/* Toggle buttons */}
        <div className="hiw-toggle">
          <button
            className={`hiw-pill same-width ${
              active === "customer" ? "active" : ""
            }`}
            onClick={() => setActive("customer")}
          >
            Customer
          </button>
          <button
            className={`hiw-pill same-width ${
              active === "builder" ? "active" : ""
            }`}
            onClick={() => setActive("builder")}
          >
            Builder
          </button>
        </div>

        {/* Steps */}
        <div className="hiw-steps-wrap">
          <ol className={`hiw-steps ${active === "customer" ? "active" : ""}`}>
            {GROUPS.customer.steps.map((s, i) => (
              <li className="step-chip" key={i}>
                <span className="chip-num">{i + 1}</span>
                <span className="chip-text">{s}</span>
              </li>
            ))}
          </ol>

          <ol className={`hiw-steps ${active === "builder" ? "active" : ""}`}>
            {GROUPS.builder.steps.map((s, i) => (
              <li className="step-chip" key={i}>
                <span className="chip-num">{i + 1}</span>
                <span className="chip-text">{s}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Media + Benefits */}
        <div className="hiw-media">
          {/* Images */}
          <figure
            className={`hiw-figure ${active === "customer" ? "active" : ""}`}
          >
            <img src={GROUPS.customer.img} alt="Customer" />
          </figure>
          <figure
            className={`hiw-figure ${active === "builder" ? "active" : ""}`}
          >
            <img src={GROUPS.builder.img} alt="Builder" />
          </figure>

          {/* Benefits */}
          <aside
            className={`hiw-benefits ${active === "customer" ? "active" : ""}`}
          >
            <h3 className="benefits-title">Benefits</h3>
            <ul className="benefits-list">
              {GROUPS.customer.benefits.map((b, i) => (
                <li key={i}>
                  <i className="fa-solid fa-check green-tick"></i> {b}
                </li>
              ))}
            </ul>
          </aside>

          <aside
            className={`hiw-benefits ${active === "builder" ? "active" : ""}`}
          >
            <h3 className="benefits-title">Benefits</h3>
            <ul className="benefits-list">
              {GROUPS.builder.benefits.map((b, i) => (
                <li key={i}>
                  <i className="fa-solid fa-check green-tick"></i> {b}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
