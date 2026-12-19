export const DEFAULT_WATCHLIST = [
  { symbol: "AAPL", name: "Apple Inc." },
  { symbol: "MSFT", name: "Microsoft Corp." },
  { symbol: "GOOGL", name: "Alphabet Inc." },
  { symbol: "AMZN", name: "Amazon.com Inc." },
  { symbol: "TSLA", name: "Tesla Inc." },
  { symbol: "NVDA", name: "NVIDIA Corp." },
  { symbol: "META", name: "Meta Platforms Inc." },
  { symbol: "NFLX", name: "Netflix Inc." },
];

export const SYMBOL_NAME_MAP = DEFAULT_WATCHLIST.reduce((acc, s) => {
  acc[s.symbol] = s.name;
  return acc;
}, {});

export const getCompanyName = (symbol) => SYMBOL_NAME_MAP[symbol] || symbol;
