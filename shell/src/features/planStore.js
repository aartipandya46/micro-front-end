import { create } from "zustand";

const usePlanStore = create((set) => ({
  plans: [
    {
      id: 1,
      title: "Standard Plan",
      validity: "60 days",
      dataPerDay: "2 GB",
      sms: "200 SMS",
      voice: "Unlimited",
      price: 399,
    },
    {
      id: 2,
      title: "Premium Plan",
      validity: "90 days",
      dataPerDay: "3 GB",
      sms: "300 SMS",
      voice: "Unlimited",
      price: 499,
    },
  ],

  // default selected plan
  currentPlan: null,

  // select a plan
  setCurrentPlan: (planId) =>
    set((state) => {
      const selected = state.plans.find((p) => p.id === planId);

      const newState = { currentPlan: selected };

      // for micro-frontend sync (optional)
      window.dispatchEvent(
        new CustomEvent("zustand-plan-updated", { detail: newState })
      );

      return newState;
    }),
}));

export default usePlanStore;
