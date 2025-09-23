import React, { useEffect, useState } from "react";
import "./MyBookings.css";

/*
  This component fetches bookings from:
    GET http://localhost:3000/api/v1/bookings

  It filters bookings for the current user (CURRENT_USER_ID).
  - If you have server-side endpoints to cancel or update bookings,
    replace the placeholder handleCancel function with real API calls.
*/

const CURRENT_USER_ID = "1"; // <-- change this to the logged-in user's id

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [cancelling, setCancelling] = useState({}); // booking_id -> boolean

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch("http://localhost:3000/api/v1/bookings");
        if (!res.ok) throw new Error(`API error ${res.status}`);
        const data = await res.json();
        if (cancelled) return;

        // ensure array
        const arr = Array.isArray(data) ? data : [];

        // filter for current user
        const userBookings = arr.filter((b) => String(b.user_id) === String(CURRENT_USER_ID));

        // normalize to known fields: booking_id, room_id, checkindate, checkoutdate, status, payment_id
        const normalized = userBookings.map((b) => ({
          booking_id: b.booking_id || b.id || `${Math.random()}`,
          room_id: b.room_id || b.roomId || "—",
          checkindate: b.checkindate || b.checkIn || b.check_in || "",
          checkoutdate: b.checkoutdate || b.checkOut || b.check_out || "",
          status: b.status || "unknown",
          payment_id: b.payment_id || b.paymentId || "—",
          raw: b,
        }));

        setBookings(normalized);
      } catch (err) {
        if (!cancelled) setError(err.message || "Failed to load bookings");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const fmt = (iso) => {
    try {
      if (!iso) return "—";
      return new Date(iso).toLocaleDateString();
    } catch {
      return iso;
    }
  };

  // optimistic local cancel (update status to 'cancelled')
  const handleCancel = async (bookingId) => {
    if (!confirm("Cancel this booking?")) return;
    setCancelling((s) => ({ ...s, [bookingId]: true }));

    try {
      // If you have a backend endpoint to cancel bookings, call it here.
      // Example (uncomment & adapt):
      // await fetch(`http://localhost:3000/api/v1/bookings/${bookingId}/cancel`, { method: "POST" });

      // For now update locally (optimistic)
      setBookings((prev) =>
        prev.map((b) =>
          b.booking_id === bookingId ? { ...b, status: "cancelled" } : b
        )
      );
    } catch (err) {
      alert("Failed to cancel booking. Try again.");
    } finally {
      setCancelling((s) => ({ ...s, [bookingId]: false }));
    }
  };

  return (
    <div className="mybookings-page">
      <div className="panel">
        <h2>My Bookings</h2>

        {loading && <div className="status">Loading your bookings…</div>}
        {error && <div className="status error">Error: {error}</div>}

        {!loading && !error && (
          <>
            <div className="table-wrap">
              <table className="bookings-table" role="table">
                <thead>
                  <tr>
                    <th>Booking ID</th>
                    <th>Room</th>
                    <th>Check-in</th>
                    <th>Check-out</th>
                    <th>Status</th>
                    <th>Payment</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {bookings.length === 0 && (
                    <tr>
                      <td colSpan="7" className="empty">
                        You have no bookings yet.
                      </td>
                    </tr>
                  )}

                  {bookings.map((b) => (
                    <tr key={b.booking_id}>
                      <td>
                        <div className="hotel-cell">
                          <div className="hotel-name">{b.booking_id}</div>
                        </div>
                      </td>

                      <td>{b.room_id}</td>
                      <td>{fmt(b.checkindate)}</td>
                      <td>{fmt(b.checkoutdate)}</td>

                      <td>
                        <span className={`status-pill status-${(b.status || "").toLowerCase()}`}>
                          {b.status}
                        </span>
                      </td>

                      <td>{b.payment_id}</td>

                      <td className="actions-cell">
                        <button
                          className="btn btn-primary"
                          onClick={() => alert(`View booking ${b.booking_id} — placeholder`)}
                        >
                          View
                        </button>

                        {b.status !== "cancelled" && b.status !== "completed" && (
                          <button
                            className="btn btn-outline"
                            onClick={() => handleCancel(b.booking_id)}
                            disabled={!!cancelling[b.booking_id]}
                          >
                            {cancelling[b.booking_id] ? "Cancelling..." : "Cancel"}
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
