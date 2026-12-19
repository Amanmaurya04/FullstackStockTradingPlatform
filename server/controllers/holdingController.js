const Holding = require("../models/HoldingModel");
const stockService = require("../services/stockService");

const getHoldings = async (req, res) => {
  try {

    const userId = req.user.id;

    console.log("GET HOLDINGS USER:", userId);

    const holdings = await Holding.find({
      userId: userId,
    }).sort({
      createdAt: -1,
    });

    const holdingsWithPrices = await Promise.all(

      holdings.map(async (holding) => {

        try {

          const quote =
            await stockService.getStockQuote(
              holding.symbol
            );

          const currentPrice = quote.currentPrice || 0;

          const investedValue =
            holding.quantity *
            holding.averagePrice;

          const currentValue =
            holding.quantity *
            currentPrice;

          const profitLoss =
            currentValue -
            investedValue;

          const profitLossPercentage =
            investedValue > 0
              ? (profitLoss / investedValue) * 100
              : 0;

          return {

            _id: holding._id,

            symbol: holding.symbol,

            companyName:
              holding.companyName,

            quantity:
              holding.quantity,

            averagePrice:
              holding.averagePrice,

            currentPrice:

              currentPrice,

            investedValue:

              investedValue,

            currentValue:

              currentValue,

            profitLoss:

              profitLoss,

            profitLossPercentage:

              profitLossPercentage,

            dayChange:

              quote.changePercentage || 0,
          };

        } catch (error) {

          console.log(
            `Price error for ${holding.symbol}:`,
            error.message
          );

          return {

            _id: holding._id,

            symbol: holding.symbol,

            companyName:
              holding.companyName,

            quantity:
              holding.quantity,

            averagePrice:
              holding.averagePrice,

            currentPrice: 0,

            investedValue:
              holding.quantity *
              holding.averagePrice,

            currentValue: 0,

            profitLoss: 0,

            profitLossPercentage: 0,

            dayChange: 0,
          };
        }

      })
    );

    res.status(200).json({

      success: true,

      holdings:
        holdingsWithPrices,
    });

  } catch (error) {

    console.error(
      "GET HOLDINGS ERROR:",
      error.message
    );

    res.status(500).json({

      success: false,

      message:
        "Failed to fetch holdings",
    });
  }
};

module.exports = {
  getHoldings,
};