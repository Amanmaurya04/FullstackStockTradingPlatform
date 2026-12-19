import { useEffect, useState } from "react";
import WatchRow from "./WatchRow";
import { DEFAULT_WATCHLIST } from "../symbols";
import { getStockQuote } from "../../services/stockService";

const STORAGE_KEY = "kite_watchlist";

const loadWatchlist = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
  } catch {
  }
  return DEFAULT_WATCHLIST;
};

const MarketWatch = ({ selectedSymbol, onSelect }) => {
  const [watchlist, setWatchlist] = useState(loadWatchlist);
  const [query, setQuery] = useState("");
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState("");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(watchlist));
  }, [watchlist]);

  const handleRemove = (symbol) => {
    setWatchlist((prev) => prev.filter((s) => s.symbol !== symbol));
  };

  const handleAdd = async (e) => {
    e.preventDefault();

    const symbol = query.trim().toUpperCase();
    if (!symbol) return;

    if (watchlist.some((s) => s.symbol === symbol)) {
      setSearchError("Already in your watchlist");
      return;
    }

    setSearching(true);
    setSearchError("");

    try {
      const quote = await getStockQuote(symbol);

      if (!quote.currentPrice || quote.currentPrice === 0) {
        setSearchError(`No data found for "${symbol}"`);
        return;
      }

      setWatchlist((prev) => [...prev, { symbol, name: symbol }]);
      setQuery("");
      onSelect(symbol);
    } catch {
      setSearchError(`No data found for "${symbol}"`);
    } finally {
      setSearching(false);
    }
  };

  return (
    <div className="market-watch">
      <div className="market-watch-search">
        <form onSubmit={handleAdd}>
          <input
            type="text"
            placeholder="Add symbol e.g. AMD, INTC..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSearchError("");
            }}
          />
        </form>
        {searchError && (
          <div style={{ color: "#b3261e", fontSize: "11.5px", marginTop: "6px" }}>
            {searchError}
          </div>
        )}
        {searching && (
          <div style={{ color: "#6c7076", fontSize: "11.5px", marginTop: "6px" }}>
            Checking...
          </div>
        )}
      </div>

      <div className="market-watch-list">
        {watchlist.map((item) => (
          <WatchRow
            key={item.symbol}
            symbol={item.symbol}
            companyName={item.name}
            selected={item.symbol === selectedSymbol}
            onSelect={onSelect}
            onRemove={handleRemove}
          />
        ))}

        {watchlist.length === 0 && (
          <div className="kite-empty-state">
            Your watchlist is empty. Add a symbol above.
          </div>
        )}
      </div>
    </div>
  );
};

export default MarketWatch;
