import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getHoldings } from "../../services/orderService";
import useLivePrice from "../../hooks/useLivePrice";

const HoldingRow = ({ holding, onTrade }) => {
  const { price: livePrice } = useLivePrice(holding.symbol, holding.currentPrice);

  const ltp = livePrice ?? holding.currentPrice;
  const currentValue = ltp * holding.quantity;
  const investedValue = holding.averagePrice * holding.quantity;
  const pnl = currentValue - investedValue;
  const pnlPct = investedValue > 0 ? (pnl / investedValue) * 100 : 0;

  return (
    <tr>
      <td>
        <div className="symbol-cell">
          <span className="sym">{holding.symbol}</span>
          <span className="co">{holding.companyName}</span>
        </div>
      </td>
      <td>{holding.quantity}</td>
      <td>₹{holding.averagePrice.toFixed(2)}</td>
      <td>₹{ltp.toFixed(2)}</td>
      <td>₹{investedValue.toFixed(2)}</td>
      <td>₹{currentValue.toFixed(2)}</td>
      <td className={pnl >= 0 ? "up-text" : "down-text"}>
        {pnl >= 0 ? "+" : ""}
        ₹{pnl.toFixed(2)} ({pnlPct >= 0 ? "+" : ""}
        {pnlPct.toFixed(2)}%)
      </td>
      <td>
        <button className="btn-link-action" onClick={() => onTrade(holding.symbol)}>
          Trade
        </button>
      </td>
    </tr>
  );
};

const Holdings = () => {
  const navigate = useNavigate();
  const [holdings, setHoldings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getHoldings()
      .then((res) => setHoldings(res.holdings || []))
      .catch(() => setError("Failed to load holdings"))
      .finally(() => setLoading(false));
  }, []);

  const handleTrade = (symbol) => {
    navigate(`/dashboard/watchlist?symbol=${symbol}`);
  };

  return (
    <div className="kite-page">
      <div className="kite-page-title">Holdings</div>

      <div className="kite-table-wrap">
        {loading ? (
          <div className="kite-empty-state">Loading holdings...</div>
        ) : error ? (
          <div className="kite-empty-state">{error}</div>
        ) : holdings.length === 0 ? (
          <div className="kite-empty-state">
            You don't hold any stocks yet. Head to the Watchlist to buy your
            first stock.
          </div>
        ) : (
          <table className="kite-table">
            <thead>
              <tr>
                <th>Instrument</th>
                <th>Qty</th>
                <th>Avg. Cost</th>
                <th>LTP</th>
                <th>Invested</th>
                <th>Current Value</th>
                <th>P&amp;L</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {holdings.map((h) => (
                <HoldingRow key={h._id} holding={h} onTrade={handleTrade} />
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Holdings;
