const User = require("../models/UserModel");
const Transaction = require("../models/TransactionModel");

const getUserProfile = async (req, res) => {
  try {
    const userId = req.user.id;

    const user = await User.findById(userId).select(
      "username email balance"
    );

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      user: {
        username: user.username,
        email: user.email,
        balance: user.balance,
      },
    });

  } catch (error) {
    console.error(
      "GET USER ERROR:",
      error.message
    );

    res.status(500).json({
      message: "Failed to fetch user",
    });
  }
};

const addFunds = async (req, res) => {
  try {
    const userId = req.user.id;
    const { amount } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({
        message: "Enter a valid amount",
      });
    }

    if (amount > 1000000) {
      return res.status(400).json({
        message: "Maximum ₹10,00,000 can be added at once",
      });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    user.balance += Number(amount);
    await user.save();

    await Transaction.create({
      userId: userId,
      type: "DEPOSIT",
      amount: Number(amount),
      description: "Added virtual funds",
    });

    res.status(200).json({
      success: true,
      message: `₹${amount} added successfully`,
      balance: user.balance,
    });
  } catch (error) {
    console.error("ADD FUNDS ERROR:", error.message);

    res.status(500).json({
      message: "Failed to add funds",
    });
  }
};

const getTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find({
      userId: req.user.id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      transactions,
    });
  } catch (error) {
    console.error("GET TRANSACTIONS ERROR:", error.message);

    res.status(500).json({
      message: "Failed to fetch transactions",
    });
  }
};

module.exports = {
  getUserProfile,
  addFunds,
  getTransactions,
};
