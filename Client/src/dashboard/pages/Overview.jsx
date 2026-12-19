import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { getHoldings } from "../../services/orderService";
import { getOrders } from "../../services/orderService";

const Overview = () => {
  const { user } = useAuth();
  const [holdings, setHoldings] = useState([]);
  const [pendingCount, setPendingCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    Promise.all([getHoldings(), getOrders()])
      .then(([holdingsRes, ordersRes]) => {
        if (cancelled) return;
        setHoldings(holdingsRes.holdings || []);
        setPendingCount(
          (ordersRes.orders || []).filter((o) => o.status === "PENDING").length
        );
      })
      .catch(() => {})
      .finally(() => !cancelled && setLoading(false));

    return () => {
      cancelled = true;
    };
  }, []);

  const investedValue = holdings.reduce((sum, h) => sum + h.investedValue, 0);
  const currentValue = holdings.reduce((sum, h) => sum + h.currentValue, 0);
  const totalPnL = currentValue - investedValue;
  const pnlPct = investedValue > 0 ? (totalPnL / investedValue) * 100 : 0;

  return (
    <div className="kite-page">
      <div className="kite-page-title">Overview</div>

      <div className="kite-cards-row">
        <div className="kite-card">
          <div className="card-label">Available Funds</div>
          <div className="card-value">
            ₹{(user?.balance ?? 0).toLocaleString("en-IN", { maximumFractionDigits: 2 })}
          </div>
          <div className="card-sub">
            <Link to="/dashboard/funds" className="btn-link-action" style={{ padding: 0 }}>
              Add funds →
            </Link>
          </div>
        </div>

        <div className="kite-card">
          <div className="card-label">Holdings Value</div>
          <div className="card-value">
            ₹{currentValue.toLocaleString("en-IN", { maximumFractionDigits: 2 })}
          </div>
          <div className="card-sub">
            Invested: ₹{investedValue.toLocaleString("en-IN", { maximumFractionDigits: 2 })}
          </div>
        </div>

        <div className="kite-card">
          <div className="card-label">Total P&amp;L</div>
          <div className={"card-value " + (totalPnL >= 0 ? "up-text" : "down-text")}>
            {totalPnL >= 0 ? "+" : ""}
            ₹{totalPnL.toLocaleString("en-IN", { maximumFractionDigits: 2 })}
          </div>
          <div className={"card-sub " + (totalPnL >= 0 ? "up-text" : "down-text")}>
            {pnlPct >= 0 ? "+" : ""}
            {pnlPct.toFixed(2)}%
          </div>
        </div>

        <div className="kite-card">
          <div className="card-label">Pending Stop-Loss Orders</div>
          <div className="card-value">{pendingCount}</div>
          <div className="card-sub">
            <Link to="/dashboard/orders" className="btn-link-action" style={{ padding: 0 }}>
              View order book →
            </Link>
          </div>
        </div>
      </div>

      <div className="section-heading">Your Holdings</div>

      <div className="kite-table-wrap">
        {loading ? (
          <div className="kite-empty-state">Loading...</div>
        ) : holdings.length === 0 ? (
          <div className="kite-empty-state">
            You don't own any stocks yet.{" "}
            <Link to="/dashboard/watchlist" className="btn-link-action" style={{ padding: 0 }}>
              Start trading →
            </Link>
          </div>
        ) : (
          <table className="kite-table">
            <thead>
              <tr>
                <th>Instrument</th>
                <th>Qty</th>
                <th>Avg. Cost</th>
                <th>LTP</th>
                <th>P&amp;L</th>
              </tr>
            </thead>
            <tbody>
              {holdings.map((h) => (
                <tr key={h._id}>
                  <td>
                    <div className="symbol-cell">
                      <span className="sym">{h.symbol}</span>
                      <span className="co">{h.companyName}</span>
                    </div>
                  </td>
                  <td>{h.quantity}</td>
                  <td>₹{h.averagePrice.toFixed(2)}</td>
                  <td>₹{h.currentPrice.toFixed(2)}</td>
                  <td className={h.profitLoss >= 0 ? "up-text" : "down-text"}>
                    {h.profitLoss >= 0 ? "+" : ""}
                    ₹{h.profitLoss.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Overview;
