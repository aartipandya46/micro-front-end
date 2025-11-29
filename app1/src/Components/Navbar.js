import React, { useEffect, useState } from "react";

function Navbar({ organizationName }) {
  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-light bg-light">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">
            {organizationName}
          </a>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;
