const orderService = require("../services/orderService");

const buyStock = async (req, res) => {
  try {

    console.log("USER FROM TOKEN:", req.user);

    const result = await orderService.buyStock(
      req.user.id,
      req.body
    );

    res.status(201).json(result);

  } catch (error) {

    console.log("BUY ERROR:", error.message);

    res.status(400).json({
      message: error.message,
    });
  }
};

const sellStock = async (req, res) => {
  try {

    const result = await orderService.sellStock(
      req.user.id,
      req.body
    );

    res.status(201).json(result);

  } catch (error) {

    console.log("SELL ERROR:", error.message);

    res.status(400).json({
      message: error.message,
    });
  }
};

const getHoldings = async (req, res) => {

  try {

    console.log("GET HOLDINGS USER:", req.user);

    const result = await orderService.getHoldings(
      req.user.id
    );

    res.status(200).json(result);

  } catch (error) {

    console.log(
      "GET HOLDINGS ERROR:",
      error.message
    );

    res.status(400).json({
      message: error.message,
    });
  }
};

const placeStopLoss = async (req, res) => {
  try {
    const result = await orderService.placeStopLossOrder(
      req.user.id,
      req.body
    );

    res.status(201).json(result);
  } catch (error) {
    console.log("STOP LOSS ERROR:", error.message);

    res.status(400).json({
      message: error.message,
    });
  }
};

const cancelOrder = async (req, res) => {
  try {
    const result = await orderService.cancelOrder(
      req.user.id,
      req.params.id
    );

    res.status(200).json(result);
  } catch (error) {
    console.log("CANCEL ORDER ERROR:", error.message);

    res.status(400).json({
      message: error.message,
    });
  }
};

const getOrders = async (req, res) => {
  try {
    const orders = await orderService.getOrderHistory(req.user.id);

    res.status(200).json({
      success: true,
      orders,
    });
  } catch (error) {
    console.log("GET ORDERS ERROR:", error.message);

    res.status(400).json({
      message: error.message,
    });
  }
};

module.exports = {
  buyStock,
  sellStock,
  getHoldings,
  placeStopLoss,
  cancelOrder,
  getOrders,
};
