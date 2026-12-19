import { useEffect, useState } from "react";
import { getOrders } from "../../services/orderService";
import useLivePrice from "../../hooks/useLivePrice";

const isToday = (dateStr) => {
  const d = new Date(dateStr);
  const now = new Date();
  return (
    d.getFullYear() === now.getFullYear() &&
    d.getMonth() === now.getMonth() &&
    d.getDate() === now.getDate()
  );
};

const PositionRow = ({ position }) => {
  const { price: livePrice } = useLivePrice(position.symbol, position.avgPrice);
  const ltp = livePrice ?? position.avgPrice;

  const pnl = (ltp - position.avgPrice) * position.netQty;

  return (
    <tr>
      <td>
        <div className="symbol-cell">
          <span className="sym">{position.symbol}</span>
          <span className="co">{position.companyName}</span>
        </div>
      </td>
      <td className={position.netQty >= 0 ? "up-text" : "down-text"}>
        {position.netQty >= 0 ? "+" : ""}
        {position.netQty}
      </td>
      <td>₹{position.avgPrice.toFixed(2)}</td>
      <td>₹{ltp.toFixed(2)}</td>
      <td className={pnl >= 0 ? "up-text" : "down-text"}>
        {pnl >= 0 ? "+" : ""}
        ₹{pnl.toFixed(2)}
      </td>
    </tr>
  );
};

const Positions = () => {
  const [positions, setPositions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getOrders()
      .then((res) => {
        const todaysCompleted = (res.orders || []).filter(
          (o) => o.status === "COMPLETED" && isToday(o.createdAt)
        );

        const bySymbol = {};

        for (const order of todaysCompleted) {
          if (!bySymbol[order.symbol]) {
            bySymbol[order.symbol] = {
              symbol: order.symbol,
              companyName: order.companyName,
              netQty: 0,
              totalCost: 0,
            };
          }

          const entry = bySymbol[order.symbol];
          const signedQty = order.orderType === "BUY" ? order.quantity : -order.quantity;

          entry.netQty += signedQty;
          entry.totalCost += signedQty * order.price;
        }

        const derived = Object.values(bySymbol)
          .filter((p) => p.netQty !== 0)
          .map((p) => ({
            ...p,
            avgPrice: Math.abs(p.totalCost / p.netQty),
          }));

        setPositions(derived);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="kite-page">
      <div className="kite-page-title">Positions</div>
      <p style={{ color: "#6c7076", fontSize: "13px", marginTop: "-10px", marginBottom: "18px" }}>
        Net quantity bought/sold today, per instrument, marked to the live
        price.
      </p>

      <div className="kite-table-wrap">
        {loading ? (
          <div className="kite-empty-state">Loading positions...</div>
        ) : positions.length === 0 ? (
          <div className="kite-empty-state">
            No trades placed today. Positions reset each day.
          </div>
        ) : (
          <table className="kite-table">
            <thead>
              <tr>
                <th>Instrument</th>
                <th>Net Qty</th>
                <th>Avg. Price</th>
                <th>LTP</th>
                <th>P&amp;L</th>
              </tr>
            </thead>
            <tbody>
              {positions.map((p) => (
                <PositionRow key={p.symbol} position={p} />
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Positions;
