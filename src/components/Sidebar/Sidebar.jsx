import React from "react";
import { NavLink } from "react-router-dom";
import "./Sidebar.css";

export default function Sidebar() {
  const items = [
    { to: "/guest/browse", label: "Browse Hotels" },
    { to: "/guest/bookings", label: "My Bookings" },
    { to: "/guest/loyalty", label: "Loyalty Points" },
    { to: "/guest/reviews", label: "Reviews" },
    { to: "/guest/addresses", label: "Saved Address" },
  ];

  return (
    <aside className="guest-sidebar">
        
      <nav className="sidebar-nav">
        {items.map((it) => (
          <NavLink
            key={it.to}
            to={it.to}
            className={({ isActive }) =>
              isActive ? "nav-item active" : "nav-item"
            }
          >
            {it.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
