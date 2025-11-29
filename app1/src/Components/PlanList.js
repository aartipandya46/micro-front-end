import React, { useState, useEffect } from "react";
import RazorpayButton from "./RazorpayButton";

export default function PlanList() {
  const [plans, setPlans] = useState([]);

  // ------------------------------
  // LISTEN FOR PLANS FROM HOST
  // ------------------------------
  useEffect(() => {
    const handler = (e) => {
      const { plans } = e.detail;
      setPlans(plans);
    };

    window.addEventListener("zustand-store-updated", handler);

    return () => {
      window.removeEventListener("zustand-store-updated", handler);
    };
  }, []);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "15px",
        padding: "10px",
      }}
    >
      {plans.length === 0 && <p>No plans found.</p>}

      {plans.map((p) => (
        <div
          key={p.id}
          style={{
            border: "1px solid #ddd",
            padding: 16,
            borderRadius: 8,
            width: "300px",
          }}
        >
          <h6>{p.title}</h6>
          <p>
            <strong>Validity:</strong> {p.validity}
          </p>
          <p>
            <strong>Data:</strong> {p.dataPerDay}
          </p>
          <p>
            <strong>SMS:</strong> {p.sms}
          </p>
          <p>
            <strong>Voice:</strong> {p.voice}
          </p>

          <RazorpayButton id={p.id} amount={p.price} />
        </div>
      ))}
    </div>
  );
}
