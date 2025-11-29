import React from "react";
import App from "./App";
import ReactDOM from "react-dom";

import usePlanStore from "./features/planStore";

/* Listen for remote actions
window.addEventListener("zustand-remote-action", (e) => {
  const { type, payload } = e.detail;
  const planStore = usePlanStore.getState();

  switch (type) {
    case "SET_PLAN_BY_ID":
      planStore.setCurrentPlan(payload);
      break;
  }

  window.dispatchEvent(
    new CustomEvent("zustand-store-updated", {
      detail: { currentPlan: planStore?.currentPlan, plans: planStore.plans },
    })
  );
});
*/
window.addEventListener("zustand-remote-action", (e) => {
  const { type, payload } = e.detail;
  const store = usePlanStore.getState();

  switch (type) {
    case "SET_PLAN_BY_ID":
      // update Zustand
      store.setCurrentPlan(payload);
      console.log(payload, "payload");
      // read updated state (MUST use getState())
      const updatedState = usePlanStore.getState();

      // dispatch updated data
      window.dispatchEvent(
        new CustomEvent("zustand-store-updated", {
          detail: {
            currentPlan: updatedState.currentPlan,
            plans: updatedState.plans,
          },
        })
      );
      break;
  }
});

window.addEventListener("load", () => {
  const plans = usePlanStore.getState().plans;
  const currentPlan = usePlanStore.getState().plans;

  window.dispatchEvent(
    new CustomEvent("zustand-store-updated", {
      detail: { plans, currentPlan },
    })
  );
});

ReactDOM.render(<App />, document.getElementById("root"));
