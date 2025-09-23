import React from "react";
import { Link } from "react-router-dom";
import "./HotelCard.css";

export default function HotelCard({ hotel }) {
  // API returns hotel_id and location (not city)
  const id = hotel.hotel_id || hotel.id || hotel.hotelId;
  const name = hotel.name || "Unnamed hotel";
  const location = hotel.location || hotel.city || "";
  const rating = hotel.rating ?? "—";

  // If API provides images later, use them; else fallback
  const image =
    hotel.image ||
    hotel.images?.[0] ||
    "/placeholder-hotel.jpg"; // place this file inside /public folder

  return (
    <article className="hotel-card">
      <div className="hotel-thumb-wrap">
        <img src={image} alt={name} className="hotel-thumb" />
      </div>

      <div className="hotel-body">
        <h3 className="hotel-name">{name}</h3>
        <p className="hotel-location">{location}</p>

        <div className="hotel-meta">
          <span className="hotel-rating">⭐ {rating}</span>
        </div>

        <div className="hotel-actions">
          <Link to={`/hotel/${id}`} className="btn small">
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}
