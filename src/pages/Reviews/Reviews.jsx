import React, { useEffect, useState } from "react";
import "./Reviews.css";

const API_BASE = "http://localhost:3000"; // backend base URL
const CURRENT_USER_ID = "1"; // replace with actual logged-in user id

export default function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [hotels, setHotels] = useState([]);
  const [hotelMap, setHotelMap] = useState({});
  const [editing, setEditing] = useState(null); // review_id being edited
  const [formState, setFormState] = useState({}); // { review_id: { rating, comment } }
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch user's reviews + hotels
  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        // Fetch reviews
        const resReviews = await fetch(
          `${API_BASE}/api/v1/reviews/user/${CURRENT_USER_ID}`
        );
        if (!resReviews.ok)
          throw new Error(`Failed to fetch reviews: ${resReviews.status}`);
        const reviewsData = await resReviews.json();

        // Fetch hotels
        const resHotels = await fetch(`${API_BASE}/api/v1/hotels`);
        let hotelsData = [];
        if (resHotels.ok) {
          hotelsData = await resHotels.json();
        }

        // Build map hotel_id → hotel name
        const map = {};
        hotelsData.forEach((h) => {
          map[h.hotel_id] = h.name;
        });

        setReviews(reviewsData);
        setHotels(hotelsData);
        setHotelMap(map);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  // Start editing
  const handleEdit = (review) => {
    setEditing(review.review_id);
    setFormState({
      ...formState,
      [review.review_id]: {
        rating: review.rating,
        comment: review.comment,
      },
    });
  };

  // Cancel editing
  const handleCancel = () => {
    setEditing(null);
  };

  // Save updated review
  const handleSave = async (review_id) => {
    const update = formState[review_id];
    if (!update.comment || !update.rating) return;

    try {
      const res = await fetch(`${API_BASE}/api/v1/reviews/${review_id}`, {
        method: "PUT", // or PATCH depending on backend
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(update),
      });

      if (!res.ok) throw new Error(`Failed to update review: ${res.status}`);

      const updatedReview = await res.json();

      // Update local state
      setReviews((prev) =>
        prev.map((r) => (r.review_id === review_id ? updatedReview : r))
      );

      setEditing(null);
    } catch (err) {
      alert("Error updating review: " + err.message);
    }
  };

  if (loading) return <div className="status">Loading your reviews…</div>;
  if (error) return <div className="status error">Error: {error}</div>;

  if (reviews.length === 0) {
    return (
      <div className="panel">
        <h2>Your Reviews</h2>
        <div className="empty">You haven’t written any reviews yet.</div>
      </div>
    );
  }

  return (
    <div className="reviews-page">
      <div className="panel">
        <h2>Your Reviews</h2>
        <p className="muted">These are the reviews you’ve written for hotels.</p>

        <table className="reviews-table">
          <thead>
            <tr>
              <th>Hotel</th>
              <th>Rating</th>
              <th>Comment</th>
              <th>Timestamp</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {reviews.map((r) => {
              const isEditing = editing === r.review_id;
              const fs = formState[r.review_id] || {};
              return (
                <tr key={r.review_id}>
                  <td>{hotelMap[r.hotel_id] || r.hotel_id}</td>
                  <td>
                    {isEditing ? (
                      <select
                        value={fs.rating}
                        onChange={(e) =>
                          setFormState({
                            ...formState,
                            [r.review_id]: {
                              ...fs,
                              rating: Number(e.target.value),
                            },
                          })
                        }
                      >
                        <option value="5">5 — Excellent</option>
                        <option value="4">4 — Very Good</option>
                        <option value="3">3 — Good</option>
                        <option value="2">2 — Fair</option>
                        <option value="1">1 — Poor</option>
                      </select>
                    ) : (
                      <span>⭐ {r.rating}</span>
                    )}
                  </td>
                  <td>
                    {isEditing ? (
                      <textarea
                        value={fs.comment}
                        onChange={(e) =>
                          setFormState({
                            ...formState,
                            [r.review_id]: {
                              ...fs,
                              comment: e.target.value,
                            },
                          })
                        }
                      />
                    ) : (
                      r.comment
                    )}
                  </td>
                  <td>{new Date(r.timestamp).toLocaleDateString()}</td>
                  <td>
                    {isEditing ? (
                      <>
                        <button
                          className="btn btn-primary"
                          onClick={() => handleSave(r.review_id)}
                        >
                          Save
                        </button>
                        <button
                          className="btn btn-outline"
                          onClick={handleCancel}
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <button
                        className="btn btn-primary"
                        onClick={() => handleEdit(r)}
                      >
                        Edit
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
