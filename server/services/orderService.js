const User = require("../models/UserModel");
const Holding = require("../models/HoldingModel");
const Order = require("../models/OrderModel");
const Transaction = require("../models/TransactionModel");
const stockService = require("./stockService");

const buyStock = async (userId, orderData) => {
  const { symbol, companyName, quantity } = orderData;

  if (!quantity || quantity <= 0) {
    throw new Error("Quantity must be greater than 0");
  }

  if (!symbol) {
    throw new Error("Stock symbol is required");
  }
console.log("USER ID RECEIVED BY SERVICE:", userId);
  const user = await User.findById(userId);
console.log("USER FOUND:", user);

  if (!user) {
    throw new Error("User not found");
  }

  const quote = await stockService.getStockQuote(symbol);

  const currentPrice = quote.currentPrice;

  if (!currentPrice || currentPrice <= 0) {
    throw new Error("Unable to get current stock price");
  }

  const totalCost = currentPrice * quantity;

  if (user.balance < totalCost) {
    throw new Error("Insufficient balance");
  }

  let holding = await Holding.findOne({
    userId: userId,
    symbol: symbol.toUpperCase(),
  });

  const order = await Order.create({
    userId: userId,
    symbol: symbol.toUpperCase(),
    companyName: companyName,
    quantity: quantity,
    price: currentPrice,
    orderType: "BUY",
    status: "COMPLETED",
  });

  if (holding) {
    const oldQuantity = holding.quantity;
    const oldAveragePrice = holding.averagePrice;

    const newQuantity = oldQuantity + quantity;

    const newAveragePrice =
      (oldQuantity * oldAveragePrice +
        quantity * currentPrice) /
      newQuantity;

    holding.quantity = newQuantity;
    holding.averagePrice = newAveragePrice;

    await holding.save();
  } else {
    holding = await Holding.create({
      userId: userId,
      symbol: symbol.toUpperCase(),
      companyName: companyName,
      quantity: quantity,
      averagePrice: currentPrice,
    });
  }

  user.balance -= totalCost;

  await user.save();

  await Transaction.create({
    userId: userId,
    type: "BUY",
    symbol: symbol.toUpperCase(),
    amount: -totalCost,
    description: `Bought ${quantity} shares of ${symbol.toUpperCase()}`,
  });

  return {
    message: "Stock purchased successfully",

    order: {
      symbol: symbol.toUpperCase(),
      quantity: quantity,
      price: currentPrice,
      totalCost: totalCost,
    },

    balance: user.balance,

    holding: {
      quantity: holding.quantity,
      averagePrice: holding.averagePrice,
    },
  };
};

const sellStock = async (userId, orderData) => {
  const { symbol, companyName, quantity } = orderData;

  if (!quantity || quantity <= 0) {
    throw new Error("Quantity must be greater than 0");
  }

  if (!symbol) {
    throw new Error("Stock symbol is required");
  }

  const user = await User.findById(userId);

  if (!user) {
    throw new Error("User not found");
  }

  const holding = await Holding.findOne({
    userId: userId,
    symbol: symbol.toUpperCase(),
  });

  if (!holding) {
    throw new Error("You do not own this stock");
  }

  if (holding.quantity < quantity) {
    throw new Error(
      `You only have ${holding.quantity} shares available to sell`
    );
  }

  const quote = await stockService.getStockQuote(symbol);

  const currentPrice = quote.currentPrice;

  if (!currentPrice || currentPrice <= 0) {
    throw new Error("Unable to get current stock price");
  }

  const totalValue = currentPrice * quantity;

  const remainingQuantity =
    holding.quantity - quantity;

  const remainingAveragePrice =
    holding.averagePrice;

  const order = await Order.create({
    userId: userId,
    symbol: symbol.toUpperCase(),
    companyName: companyName,
    quantity: quantity,
    price: currentPrice,
    orderType: "SELL",
    status: "COMPLETED",
  });

  if (remainingQuantity === 0) {
    await Holding.deleteOne({
      _id: holding._id,
    });
  } else {
    holding.quantity = remainingQuantity;

    await holding.save();
  }

  user.balance += totalValue;

  await user.save();

  await Transaction.create({
    userId: userId,
    type: "SELL",
    symbol: symbol.toUpperCase(),
    amount: totalValue,
    description: `Sold ${quantity} shares of ${symbol.toUpperCase()}`,
  });

  return {
    message: "Stock sold successfully",

    order: {
      symbol: symbol.toUpperCase(),
      quantity: quantity,
      price: currentPrice,
      totalValue: totalValue,
    },

    balance: user.balance,

    holding: {
      quantity: remainingQuantity,
      averagePrice: remainingAveragePrice,
    },
  };
};

const getHoldings = async (userId) => {
  const holdings = await Holding.find({
    userId: userId,
  }).sort({ createdAt: -1 });

  return holdings;
};

const placeStopLossOrder = async (userId, orderData) => {
  const { symbol, companyName, quantity, orderType, triggerPrice } = orderData;

  if (!quantity || quantity <= 0) {
    throw new Error("Quantity must be greater than 0");
  }

  if (!symbol) {
    throw new Error("Stock symbol is required");
  }

  if (!triggerPrice || triggerPrice <= 0) {
    throw new Error("A valid trigger price is required");
  }

  if (!["BUY", "SELL"].includes(orderType)) {
    throw new Error("orderType must be BUY or SELL");
  }

  const user = await User.findById(userId);

  if (!user) {
    throw new Error("User not found");
  }

  const upperSymbol = symbol.toUpperCase();

  const quote = await stockService.getStockQuote(upperSymbol);
  const currentPrice = quote.currentPrice;

  if (!currentPrice || currentPrice <= 0) {
    throw new Error("Unable to get current stock price");
  }

  if (orderType === "SELL") {
    const holding = await Holding.findOne({
      userId: userId,
      symbol: upperSymbol,
    });

    if (!holding || holding.quantity < quantity) {
      throw new Error("You do not have enough shares to place this stop-loss");
    }

    if (triggerPrice >= currentPrice) {
      throw new Error(
        "For a SELL stop-loss, trigger price must be below the current price"
      );
    }
  } else {
    const estimatedCost = triggerPrice * quantity;

    if (user.balance < estimatedCost) {
      throw new Error("Insufficient balance to cover this stop-loss order");
    }

    if (triggerPrice <= currentPrice) {
      throw new Error(
        "For a BUY stop-loss, trigger price must be above the current price"
      );
    }
  }

  const order = await Order.create({
    userId: userId,
    symbol: upperSymbol,
    companyName: companyName || upperSymbol,
    quantity: quantity,
    price: currentPrice,
    orderType: orderType,
    orderCategory: "SL",
    triggerPrice: triggerPrice,
    status: "PENDING",
  });

  return {
    message: "Stop-loss order placed",
    order,
  };
};

const executeStopLossOrder = async (order) => {
  const executionPayload = {
    symbol: order.symbol,
    companyName: order.companyName,
    quantity: order.quantity,
  };

  let result;

  if (order.orderType === "SELL") {
    result = await sellStock(order.userId, executionPayload);
  } else {
    result = await buyStock(order.userId, executionPayload);
  }

  order.status = "COMPLETED";
  order.executedAt = new Date();
  order.price = result.order.price;
  await order.save();

  return result;
};

const cancelOrder = async (userId, orderId) => {
  const order = await Order.findOne({ _id: orderId, userId: userId });

  if (!order) {
    throw new Error("Order not found");
  }

  if (order.status !== "PENDING") {
    throw new Error("Only pending orders can be cancelled");
  }

  order.status = "CANCELLED";
  await order.save();

  return { message: "Order cancelled", order };
};

const getOrderHistory = async (userId) => {
  const orders = await Order.find({ userId }).sort({ createdAt: -1 });
  return orders;
};

const getPendingStopLossOrders = async () => {
  return Order.find({ status: "PENDING", orderCategory: "SL" });
};

module.exports = {
  buyStock,
  sellStock,
  getHoldings,
  placeStopLossOrder,
  executeStopLossOrder,
  cancelOrder,
  getOrderHistory,
  getPendingStopLossOrders,
};
