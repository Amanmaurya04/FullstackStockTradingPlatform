import { useEffect, useState } from "react";
import useLivePrice from "../../hooks/useLivePrice";
import { getStockQuote } from "../../services/stockService";

const WatchRow = ({ symbol, companyName, selected, onSelect, onRemove }) => {
  const [baseline, setBaseline] = useState(null);
  const { price: livePrice, direction } = useLivePrice(symbol);

  useEffect(() => {
    let cancelled = false;

    getStockQuote(symbol)
      .then((data) => {
        if (!cancelled) setBaseline(data);
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [symbol]);

  const ltp = livePrice ?? baseline?.currentPrice ?? null;

  const previousClose = baseline?.previousClose;
  const changePct =
    previousClose && ltp
      ? ((ltp - previousClose) / previousClose) * 100
      : baseline?.changePercentage;

  const isUp = changePct != null && changePct >= 0;

  return (
    <div
      className={"watch-row" + (selected ? " selected" : "")}
      onClick={() => onSelect(symbol)}
    >
      <div className="symbol-block">
        <span className="symbol">{symbol}</span>
        <span className="company">{companyName}</span>
      </div>

      <div className="price-block">
        <span
          className={
            "ltp " +
            (direction === "up"
              ? "up-text"
              : direction === "down"
              ? "down-text"
              : "")
          }
        >
          {ltp != null ? ltp.toFixed(2) : "—"}
        </span>
        <span className={"chg " + (isUp ? "up-text" : "down-text")}>
          {changePct != null
            ? `${isUp ? "+" : ""}${changePct.toFixed(2)}%`
            : ""}
        </span>
      </div>

      <button
        className="remove-btn"
        onClick={(e) => {
          e.stopPropagation();
          onRemove(symbol);
        }}
        title="Remove from watchlist"
      >
        ×
      </button>
    </div>
  );
};

export default WatchRow;
