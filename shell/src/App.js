import React, { Suspense } from "react";

const Navbar = React.lazy(() => import("app1/Navbar"));
const PlanList = React.lazy(() => import("app1/PlanList"));
const UsageHistory = React.lazy(() => import("app2/UsageHistory"));

const App = () => {
  return (
    <div>
      <Suspense fallback={"loading..."}>
        <Navbar organizationName="HPIP" />
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-evenly",
          }}
        >
          <PlanList />
          <UsageHistory />
        </div>
      </Suspense>
    </div>
  );
};

export default App;
