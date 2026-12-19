import { useParams, Link } from "react-router-dom";
import StockChart from "../components/StockChart";
import OrderTicket from "../components/OrderTicket";
import useLivePrice from "../../hooks/useLivePrice";
import { getCompanyName } from "../symbols";

const StockDetails = () => {
  const { symbol } = useParams();
  const upperSymbol = symbol?.toUpperCase();
  const { price: livePrice, direction } = useLivePrice(upperSymbol);

  return (
    <div className="kite-page">
      <Link
        to="/dashboard/watchlist"
        className="btn-link-action"
        style={{ padding: 0, marginBottom: "14px", display: "inline-block" }}
      >
        ← Back to Watchlist
      </Link>

      <div className="trade-panel">
        <div className="trade-panel-header">
          <div>
            <div className="symbol-title">{upperSymbol}</div>
            <div className="company-name">{getCompanyName(upperSymbol)}</div>
          </div>

          <div className="price-display">
            <div
              className={
                "live-price " +
                (direction === "up"
                  ? "up-text"
                  : direction === "down"
                  ? "down-text"
                  : "")
              }
            >
              {livePrice != null ? `₹${livePrice.toFixed(2)}` : "Waiting for tick..."}
            </div>
            <div className="price-change">
              <span className="live-dot" />
              Live via WebSocket
            </div>
          </div>
        </div>

        <StockChart symbol={upperSymbol} />

        <OrderTicket
          symbol={upperSymbol}
          companyName={getCompanyName(upperSymbol)}
          livePrice={livePrice}
        />
      </div>
    </div>
  );
};

export default StockDetails;
