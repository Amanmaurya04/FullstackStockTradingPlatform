const express = require("express");

const router = express.Router();

const orderController = require("../controllers/orderController");
const authMiddleware = require("../middleware/authMiddleware");

router.post(
  "/buy",
  authMiddleware,
  orderController.buyStock
);

router.post(
  "/sell",
  authMiddleware,
  orderController.sellStock
);

router.get(
  "/holdings",
  authMiddleware,
  orderController.getHoldings
);

router.post(
  "/stop-loss",
  authMiddleware,
  orderController.placeStopLoss
);

router.get(
  "/",
  authMiddleware,
  orderController.getOrders
);

router.delete(
  "/:id",
  authMiddleware,
  orderController.cancelOrder
);

module.exports = router;
