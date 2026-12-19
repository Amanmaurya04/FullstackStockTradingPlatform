import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import MarketWatch from "../components/MarketWatch";
import StockChart from "../components/StockChart";
import OrderTicket from "../components/OrderTicket";
import useLivePrice from "../../hooks/useLivePrice";
import { getCompanyName } from "../symbols";

const Watchlist = () => {
  const [searchParams] = useSearchParams();
  const [selectedSymbol, setSelectedSymbol] = useState(
    searchParams.get("symbol") || "AAPL"
  );

  const { price: livePrice, direction } = useLivePrice(selectedSymbol);

  return (
    <div className="kite-page">
      <div className="kite-terminal">
        <MarketWatch selectedSymbol={selectedSymbol} onSelect={setSelectedSymbol} />

        <div className="trade-panel">
          <div className="trade-panel-header">
            <div>
              <div className="symbol-title">{selectedSymbol}</div>
              <div className="company-name">{getCompanyName(selectedSymbol)}</div>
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

          <StockChart symbol={selectedSymbol} />

          <OrderTicket
            symbol={selectedSymbol}
            companyName={getCompanyName(selectedSymbol)}
            livePrice={livePrice}
          />
        </div>
      </div>
    </div>
  );
};

export default Watchlist;
