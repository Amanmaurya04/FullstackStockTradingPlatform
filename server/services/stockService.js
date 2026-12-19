const axios = require("axios");

const getStockQuote = async (symbol) => {
  try {

    const response = await axios.get(
      "https://finnhub.io/api/v1/quote",
      {
        params: {
          symbol: symbol.toUpperCase(),
          token: process.env.FINNHUB_API_KEY,
        },
      }
    );

    return {
      symbol: symbol.toUpperCase(),

      currentPrice: response.data.c,

      change: response.data.d,

      changePercentage: response.data.dp,

      high: response.data.h,

      low: response.data.l,

      open: response.data.o,

      previousClose: response.data.pc,
    };

  } catch (error) {

    console.error(
      "Finnhub quote error:",
      error.response?.data ||
      error.message
    );

    throw new Error(
      "Unable to fetch stock price"
    );
  }
};

const getStockCandles = async (
  symbol,
  resolution = "5",
  from,
  to
) => {

  try {

    const response = await axios.get(
      "https://finnhub.io/api/v1/stock/candle",
      {
        params: {
          symbol: symbol.toUpperCase(),

          resolution,

          from,

          to,

          token: process.env.FINNHUB_API_KEY,
        },
      }
    );

    if (response.data.s !== "ok") {

      throw new Error(
        "Historical stock data unavailable"
      );

    }

    return response.data;

  } catch (error) {

    console.error(
      "Finnhub candle error:",
      error.response?.data ||
      error.message
    );

    throw new Error(
      "Unable to fetch historical stock data"
    );
  }
};

module.exports = {
  getStockQuote,
  getStockCandles,
};
