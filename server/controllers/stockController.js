const stockService = require("../services/stockService");

const getQuote = async (req, res) => {
  try {
    const { symbol } = req.params;

    if (!symbol) {
      return res.status(400).json({
        message: "Stock symbol is required",
      });
    }

    const quote = await stockService.getStockQuote(
      symbol.toUpperCase()
    );

    res.status(200).json({
      symbol: symbol.toUpperCase(),
      currentPrice: quote.currentPrice,
      change: quote.change,
      changePercentage: quote.changePercentage,
      high: quote.high,
      low: quote.low,
      open: quote.open,
      previousClose: quote.previousClose,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getQuote,
};
