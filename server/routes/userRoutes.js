const express = require("express");

const router = express.Router();

const userController = require("../controllers/userController");
const authMiddleware = require("../middleware/authMiddleware");

router.get(
  "/",
  authMiddleware,
  userController.getUserProfile
);

router.post(
  "/add-funds",
  authMiddleware,
  userController.addFunds
);

router.get(
  "/transactions",
  authMiddleware,
  userController.getTransactions
);

module.exports = router;