import React, { useState, useEffect } from "react";

export default function UsageHistory() {
  const [plan, setPlan] = useState({});

  useEffect(() => {
    const handler = (e) => {
      console.log(e.detail, "detail");
      const { currentPlan } = e.detail;
      setPlan(currentPlan);
    };

    window.addEventListener("zustand-store-updated", handler);

    return () => {
      window.removeEventListener("zustand-store-updated", handler);
    };
  }, []);

  console.log(plan);

  function addDays(days) {
    const date = new Date();
    date.setDate(date.getDate() + days);
    return date.toDateString();
  }

  return (
    <div
      style={{
        maxWidth: 400,
        fontFamily: "Arial, sans-serif",
        padding: 20,
        border: "1px solid black",
        borderRadius: 8,
      }}
    >
      <h3 style={{ marginBottom: 0 }}>My Plans</h3>

      <p style={{ color: "red", fontWeight: "bold", marginTop: 4 }}>
        EXPIRING IN {plan.validity}
      </p>

      <hr />

      <h5 style={{ marginTop: 0 }}>{plan.title}</h5>

      <p style={{ color: "#555", fontSize: 14, marginTop: 0 }}>
        Expires on {addDays(parseInt(plan.validity))}
      </p>

      <hr />

      {/* Data */}
      <div>
        <h6>Data</h6>
        <p>
          {plan.dataPerDay} left of {plan.dataPerDay}
        </p>
        <p>*Renews on {addDays(1)}</p>
      </div>

      <hr />

      {/* SMS */}
      <div>
        <h6>SMS</h6>
        <p>
          {plan.sms} left of {plan.sms}
        </p>
        <p>*Renews on {addDays(1)}</p>
      </div>

      <hr />

      {/* Voice */}
      <div>
        <h6>Voice</h6>
        <p>{plan.voice}</p>
      </div>
    </div>
  );
}
