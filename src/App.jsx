import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import GuestLayout from "./layouts/GuestLayout";

import Browse from "./pages/Browse/Browse";
import MyBookings from "./pages/MyBookings/MyBookings";
import Loyalty from "./pages/Loyalty/Loyalty";
import Reviews from "./pages/Reviews/Reviews";
import SavedAddress from "./pages/SavedAddress/SavedAddress";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/guest/browse" replace />} />
        <Route path="/guest" element={<GuestLayout />}>
          <Route path="browse" element={<Browse />} />
          <Route path="bookings" element={<MyBookings />} />
          <Route path="loyalty" element={<Loyalty />} />
          <Route path="reviews" element={<Reviews />} />
          <Route path="addresses" element={<SavedAddress />} />
          <Route index element={<Navigate to="browse" replace />} />
        </Route>
        <Route path="*" element={<div style={{ padding: 24 }}>404 — not found</div>} />
      </Routes>
    </Router>
  );
}
