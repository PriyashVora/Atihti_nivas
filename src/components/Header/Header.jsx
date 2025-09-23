import React from "react";
import "./Header.css";

export default function Header(){
  return (
    <header className="guest-header">
      <div className="header-left">
        <span className="logo">LOGO</span>
        <h1 className="dashboard-title">Guest Dashboard</h1>
      </div>
    </header>
  );
}
