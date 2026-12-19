const orderService = require("./orderService");
const stockService = require("./stockService");

const CHECK_INTERVAL_MS = 10000;

let intervalHandle = null;

const checkAndExecutePendingOrders = async () => {
  try {
    const pendingOrders = await orderService.getPendingStopLossOrders();

    if (pendingOrders.length === 0) return;

    const uniqueSymbols = [
      ...new Set(pendingOrders.map((o) => o.symbol)),
    ];

    const priceMap = {};

    for (const symbol of uniqueSymbols) {
      try {
        const quote = await stockService.getStockQuote(symbol);
        priceMap[symbol] = quote.currentPrice;
      } catch (error) {
        console.log(
          `[stopLossMonitor] price fetch failed for ${symbol}:`,
          error.message
        );
      }
    }

    for (const order of pendingOrders) {
      const currentPrice = priceMap[order.symbol];

      if (!currentPrice) continue;

      const shouldTriggerSell =
        order.orderType === "SELL" && currentPrice <= order.triggerPrice;

      const shouldTriggerBuy =
        order.orderType === "BUY" && currentPrice >= order.triggerPrice;

      if (shouldTriggerSell || shouldTriggerBuy) {
        try {
          await orderService.executeStopLossOrder(order);
          console.log(
            `[stopLossMonitor] executed ${order.orderType} SL for ${order.symbol} @ ${currentPrice}`
          );
        } catch (error) {
          order.status = "FAILED";
          await order.save();
          console.log(
            `[stopLossMonitor] failed to execute SL order ${order._id}:`,
            error.message
          );
        }
      }
    }
  } catch (error) {
    console.log("[stopLossMonitor] error:", error.message);
  }
};

const start = () => {
  if (intervalHandle) return;

  console.log(
    `[stopLossMonitor] started, checking every ${CHECK_INTERVAL_MS / 1000}s`
  );

  intervalHandle = setInterval(checkAndExecutePendingOrders, CHECK_INTERVAL_MS);
};

const stop = () => {
  if (intervalHandle) {
    clearInterval(intervalHandle);
    intervalHandle = null;
  }
};

module.exports = { start, stop };
