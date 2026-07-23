import React from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <ul class="nav nav-tabs justify-content-center mt-3">
        <li className="nav-item">
          <NavLink
            to="/"
            end
            className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}
          >
            Hem
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink
            to="/portfolio"
            className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}
          >
            Portfolio
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink
            to="/about"
            className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}
          >
            Om Mig
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink
            to="/cv"
            className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}
          >
            CV
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
