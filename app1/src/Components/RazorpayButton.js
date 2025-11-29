import React from "react";

export default function RazorpayButton({ amount, id }) {
  const loadRazorpay = () => {
    const options = {
      key: "rzp_test_fsOm9ndG4ej9Na",
      amount: amount * 100, // amount in paise => 50000 = ₹500
      currency: "INR",
      name: "My Store",
      description: "Test Transaction",

      handler: function (response) {
        // ------------------------------
        // SEND ACTION BACK TO HOST
        // ------------------------------

        const selectPlan = (planId) => {
          window.dispatchEvent(
            new CustomEvent("zustand-remote-action", {
              detail: { type: "SET_PLAN_BY_ID", payload: planId },
            })
          );
        };
        alert("Payment Successful!");
        console.log("Payment ID:", response.razorpay_payment_id);
        selectPlan(id);
      },

      prefill: {
        name: "Aarti",
        email: "aarti@example.com",
        contact: "9876543210",
      },

      theme: { color: "#0d6efd" },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  function handleClick() {
    window.dispatchEvent(
      new CustomEvent("zustand-remote-action", {
        detail: { type: "SET_PLAN_BY_ID", payload: id },
      })
    );
    alert("Payment Successful!");
  }

  return (
    <button
      onClick={handleClick}
      style={{
        marginTop: "10px",
        padding: "6px 12px",
        borderRadius: 5,
        border: "none",
        background: "#1976d2",
        color: "#fff",
        cursor: "pointer",
      }}
    >
      Select Plan
    </button>
  );
}
