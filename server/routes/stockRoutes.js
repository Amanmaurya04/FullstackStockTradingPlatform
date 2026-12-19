const express = require("express");

const router = express.Router();

const stockService = require("../services/stockService");

router.get("/quote/:symbol", async (req, res) => {

  try {

    const { symbol } = req.params;

    const data =
      await stockService.getStockQuote(
        symbol
      );

    res.json(data);

  } catch (error) {

    console.error(
      "QUOTE ERROR:",
      error.message
    );

    res.status(500).json({
      message: error.message,
    });

  }

});

router.get("/candles/:symbol", async (req, res) => {

  try {

    const { symbol } = req.params;

    const resolution =
      req.query.resolution || "5";

    const to =
      Math.floor(
        Date.now() / 1000
      );

    const from =
      to - 24 * 60 * 60;

    const data =
      await stockService.getStockCandles(
        symbol,
        resolution,
        from,
        to
      );

    res.json(data);

  } catch (error) {

    console.error(
      "CANDLE ERROR:",
      error.message
    );

    res.status(500).json({
      message: error.message,
    });

  }

});

module.exports = router;
