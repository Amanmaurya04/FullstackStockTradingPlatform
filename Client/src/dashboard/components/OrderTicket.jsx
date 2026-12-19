import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { buyStock, sellStock, placeStopLoss } from "../../services/orderService";

const OrderTicket = ({ symbol, companyName, livePrice }) => {
  const { updateBalance } = useAuth();

  const [mode, setMode] = useState("MARKET");
  const [quantity, setQuantity] = useState(1);
  const [triggerPrice, setTriggerPrice] = useState("");
  const [slSide, setSlSide] = useState("SELL");

  const [submitting, setSubmitting] = useState(false);
  const [msg, setMsg] = useState(null);

  const resetMessage = () => setMsg(null);

  const handleMarketOrder = async (orderType) => {
    resetMessage();

    if (!quantity || quantity <= 0) {
      setMsg({ type: "error", text: "Enter a valid quantity" });
      return;
    }

    setSubmitting(true);

    try {
      const action = orderType === "BUY" ? buyStock : sellStock;
      const result = await action(symbol, companyName, quantity);

      updateBalance(result.balance);

      setMsg({
        type: "success",
        text: `${orderType === "BUY" ? "Bought" : "Sold"} ${quantity} ${symbol} @ ₹${result.order.price.toFixed(
          2
        )}`,
      });
    } catch (err) {
      setMsg({
        type: "error",
        text: err.response?.data?.message || "Order failed",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleStopLossOrder = async (e) => {
    e.preventDefault();
    resetMessage();

    if (!quantity || quantity <= 0) {
      setMsg({ type: "error", text: "Enter a valid quantity" });
      return;
    }

    if (!triggerPrice || Number(triggerPrice) <= 0) {
      setMsg({ type: "error", text: "Enter a valid trigger price" });
      return;
    }

    setSubmitting(true);

    try {
      await placeStopLoss({
        symbol,
        companyName,
        quantity,
        orderType: slSide,
        triggerPrice,
      });

      setMsg({
        type: "success",
        text: `Stop-loss ${slSide} order placed for ${quantity} ${symbol} @ trigger ₹${triggerPrice}`,
      });
      setTriggerPrice("");
    } catch (err) {
      setMsg({
        type: "error",
        text: err.response?.data?.message || "Failed to place stop-loss order",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="order-ticket">
      <div className="order-ticket-tabs">
        <button
          className={"order-ticket-tab" + (mode === "MARKET" ? " active" : "")}
          onClick={() => {
            setMode("MARKET");
            resetMessage();
          }}
        >
          Market Order
        </button>
        <button
          className={"order-ticket-tab" + (mode === "SL" ? " active" : "")}
          onClick={() => {
            setMode("SL");
            resetMessage();
          }}
        >
          Stop-Loss
        </button>
      </div>

      {mode === "MARKET" && (
        <>
          <div className="order-ticket-form-row">
            <div className="order-ticket-field">
              <label>Quantity</label>
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
              />
            </div>
            <div className="order-ticket-field">
              <label>LTP</label>
              <input type="text" value={livePrice ? livePrice.toFixed(2) : "—"} disabled />
            </div>
          </div>

          <div className="order-ticket-actions">
            <button
              className="btn-buy"
              disabled={submitting}
              onClick={() => handleMarketOrder("BUY")}
            >
              {submitting ? "Placing..." : "BUY"}
            </button>
            <button
              className="btn-sell"
              disabled={submitting}
              onClick={() => handleMarketOrder("SELL")}
            >
              {submitting ? "Placing..." : "SELL"}
            </button>
          </div>
        </>
      )}

      {mode === "SL" && (
        <form onSubmit={handleStopLossOrder}>
          <div className="order-ticket-tabs">
            <button
              type="button"
              className={"order-ticket-tab" + (slSide === "SELL" ? " active" : "")}
              onClick={() => setSlSide("SELL")}
            >
              SL - Sell
            </button>
            <button
              type="button"
              className={"order-ticket-tab" + (slSide === "BUY" ? " active" : "")}
              onClick={() => setSlSide("BUY")}
            >
              SL - Buy
            </button>
          </div>

          <div className="order-ticket-form-row">
            <div className="order-ticket-field">
              <label>Quantity</label>
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
              />
            </div>
            <div className="order-ticket-field">
              <label>Trigger Price</label>
              <input
                type="number"
                step="0.01"
                placeholder={livePrice ? livePrice.toFixed(2) : "0.00"}
                value={triggerPrice}
                onChange={(e) => setTriggerPrice(e.target.value)}
              />
            </div>
          </div>

          <div className="order-ticket-actions">
            <button
              type="submit"
              className={slSide === "BUY" ? "btn-buy" : "btn-sell"}
              disabled={submitting}
              style={{ flex: "none", width: "100%" }}
            >
              {submitting ? "Placing..." : `Place ${slSide} Stop-Loss`}
            </button>
          </div>

          <div className="order-ticket-hint">
            {slSide === "SELL"
              ? "Triggers a SELL when the price falls to or below the trigger price. Requires you already hold this stock."
              : "Triggers a BUY when the price rises to or above the trigger price."}
          </div>
        </form>
      )}

      {msg && (
        <div className={`order-ticket-msg ${msg.type}`}>{msg.text}</div>
      )}
    </div>
  );
};

export default OrderTicket;
