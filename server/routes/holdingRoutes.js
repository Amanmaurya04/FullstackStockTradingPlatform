const express = require("express");

const router = express.Router();

const holdingController = require("../controllers/holdingController");
const authMiddleware = require("../middleware/authMiddleware");

router.get(
  "/",
  authMiddleware,
  holdingController.getHoldings
);

module.exports = router;