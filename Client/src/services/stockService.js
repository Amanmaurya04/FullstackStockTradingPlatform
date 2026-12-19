import api from "./api";

export const getStockQuote = async (symbol) => {
  const response = await api.get(`/stocks/quote/${symbol}`);
  return response.data;
};

export const getStockCandles = async (symbol, resolution = "5") => {
  const response = await api.get(`/stocks/candles/${symbol}`, {
    params: { resolution },
  });

  return response.data;
};
