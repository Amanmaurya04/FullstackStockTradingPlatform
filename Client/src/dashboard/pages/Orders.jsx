import { useEffect, useState } from "react";
import { getOrders, cancelOrder } from "../../services/orderService";

const StatusBadge = ({ status }) => (
  <span className={`badge badge-${status.toLowerCase()}`}>{status}</span>
);

const TypeBadge = ({ orderType }) => (
  <span className={`badge badge-${orderType.toLowerCase()}`}>{orderType}</span>
);

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState(null);

  const loadOrders = () => {
    setLoading(true);
    getOrders()
      .then((res) => setOrders(res.orders || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const handleCancel = async (orderId) => {
    setCancellingId(orderId);
    try {
      await cancelOrder(orderId);
      loadOrders();
    } catch {
      loadOrders();
    } finally {
      setCancellingId(null);
    }
  };

  const pendingOrders = orders.filter((o) => o.status === "PENDING");
  const otherOrders = orders.filter((o) => o.status !== "PENDING");

  return (
    <div className="kite-page">
      <div className="kite-page-title">Orders</div>

      {pendingOrders.length > 0 && (
        <>
          <div className="section-heading" style={{ marginTop: 0 }}>
            Pending Stop-Loss Orders
          </div>
          <div className="kite-table-wrap" style={{ marginBottom: "24px" }}>
            <table className="kite-table">
              <thead>
                <tr>
                  <th>Instrument</th>
                  <th>Type</th>
                  <th>Qty</th>
                  <th>Trigger Price</th>
                  <th>Placed At</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {pendingOrders.map((o) => (
                  <tr key={o._id}>
                    <td>
                      <div className="symbol-cell">
                        <span className="sym">{o.symbol}</span>
                        <span className="co">{o.companyName}</span>
                      </div>
                    </td>
                    <td>
                      <TypeBadge orderType={o.orderType} /> SL
                    </td>
                    <td>{o.quantity}</td>
                    <td>₹{o.triggerPrice?.toFixed(2)}</td>
                    <td>{new Date(o.createdAt).toLocaleString()}</td>
                    <td>
                      <button
                        className="btn-cancel-action"
                        disabled={cancellingId === o._id}
                        onClick={() => handleCancel(o._id)}
                      >
                        {cancellingId === o._id ? "Cancelling..." : "Cancel"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      <div className="section-heading" style={{ marginTop: 0 }}>
        Order History
      </div>

      <div className="kite-table-wrap">
        {loading ? (
          <div className="kite-empty-state">Loading orders...</div>
        ) : otherOrders.length === 0 ? (
          <div className="kite-empty-state">No completed orders yet.</div>
        ) : (
          <table className="kite-table">
            <thead>
              <tr>
                <th>Instrument</th>
                <th>Type</th>
                <th>Category</th>
                <th>Qty</th>
                <th>Price</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {otherOrders.map((o) => (
                <tr key={o._id}>
                  <td>
                    <div className="symbol-cell">
                      <span className="sym">{o.symbol}</span>
                      <span className="co">{o.companyName}</span>
                    </div>
                  </td>
                  <td>
                    <TypeBadge orderType={o.orderType} />
                  </td>
                  <td>{o.orderCategory === "SL" ? "Stop-Loss" : "Market"}</td>
                  <td>{o.quantity}</td>
                  <td>₹{o.price?.toFixed(2)}</td>
                  <td>
                    <StatusBadge status={o.status} />
                  </td>
                  <td>{new Date(o.createdAt).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Orders;
