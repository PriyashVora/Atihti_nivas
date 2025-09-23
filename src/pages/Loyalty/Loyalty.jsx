import React, { useState } from "react";
import loyaltyData from "../../data/loyalty.json";
import "./Loyalty.css";

export default function Loyalty() {
  // load initial data (local JSON). Replace with API later.
  const [account, setAccount] = useState(loyaltyData.account);
  const [history, setHistory] = useState(loyaltyData.redemptions || []);
  const [redeemAmt, setRedeemAmt] = useState("");
  const [message, setMessage] = useState(null);

  const handleRedeem = () => {
    const points = parseInt(redeemAmt, 10);
    if (Number.isNaN(points) || points <= 0) {
      setMessage({ type: "error", text: "Enter a valid positive number of points." });
      return;
    }
    if (points > account.pointsBalance) {
      setMessage({ type: "error", text: "You don't have enough points to redeem that amount." });
      return;
    }

    // Apply redemption (client-only)
    const newBalance = account.pointsBalance - points;
    const redemption = {
      id: Date.now(),
      pointsUsed: points,
      discountAmount: (points * 0.1).toFixed(2), // e.g. 0.1 currency per point (example)
      timestamp: new Date().toISOString(),
    };

    setAccount((a) => ({ ...a, pointsBalance: newBalance, lastUpdated: redemption.timestamp }));
    setHistory((h) => [redemption, ...h]);
    setRedeemAmt("");
    setMessage({ type: "success", text: `Redeemed ${points} points — ₹${redemption.discountAmount} discount applied.` });
  };

  return (
    <div className="loyalty-page">
      <div className="panel">
        <h2>Loyalty Points</h2>

        <div className="loyalty-top">
          <div className="points-card">
            <div className="points-label">Total Points</div>
            <div className="points-value">{account.pointsBalance.toLocaleString()}</div>
            <div className="points-updated">Last updated: {new Date(account.lastUpdated).toLocaleString()}</div>
          </div>

          <div className="redeem-card">
            <div className="redeem-instructions">
              Use your loyalty points for discounts on future bookings. <br />
              Example rate: <strong>1 point = ₹0.10</strong>.
            </div>

            <div className="redeem-controls">
              <input
                type="number"
                min="1"
                placeholder="Points to redeem"
                value={redeemAmt}
                onChange={(e) => setRedeemAmt(e.target.value)}
                className="redeem-input"
                aria-label="Points to redeem"
              />
              <button className="btn btn-primary" onClick={handleRedeem}>
                Redeem
              </button>
            </div>

            {message && (
              <div className={`msg ${message.type === "error" ? "msg-error" : "msg-success"}`}>
                {message.text}
              </div>
            )}
          </div>
        </div>

        <hr style={{ margin: "20px 0", border: "none", borderTop: "1px solid #f1f1f1" }} />

        <h3>Redemption History</h3>
        <div className="history-list">
          {history.length === 0 && <div className="empty">No redemptions yet.</div>}

          {history.map((r) => (
            <div key={r.id} className="history-item">
              <div>
                <div className="hist-points">-{r.pointsUsed} pts</div>
                <div className="hist-sub">₹{Number(r.discountAmount).toFixed(2)} discount</div>
              </div>
              <div className="hist-time">{new Date(r.timestamp).toLocaleString()}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
