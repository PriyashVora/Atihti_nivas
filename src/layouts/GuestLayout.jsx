import React from "react";
import { Outlet } from "react-router-dom";
import Header from "../components/Header/Header";
import Sidebar from "../components/Sidebar/Sidebar";
import "./GuestLayout.css";

export default function GuestLayout() {
  return (
    <div className="guest-shell">
      {/* fixed top header */}
      <Header />

      {/* fixed left sidebar (under header) */}
      <aside className="guest-sidebar">
        <Sidebar />
      </aside>

      {/* main content area (ONLY this scrolls) */}
      <main className="guest-main">
        <div className="container-narrow">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
