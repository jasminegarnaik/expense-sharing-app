const Expense = require("../models/Expense");
const User = require("../models/User");
const Group = require("../models/Group");
const { calculateSplits } = require("../services/splitService");

const addExpense = async (req, res) => {
  try {
    const {
      description,
      amount,
      paidBy,
      group,
      splitType,
      participants = [],
      splitValues = []
    } = req.body;

    if (!description || !amount || !paidBy || !group || !splitType) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const payer = await User.findById(paidBy);
    if (!payer) return res.status(404).json({ message: "User not found" });

    const grp = await Group.findById(group);
    if (!grp) return res.status(404).json({ message: "Group not found" });

    const splits = calculateSplits({
      amount,
      splitType,
      participants,
      splitValues
    });

    const expense = await Expense.create({
      description,
      amount,
      paidBy,
      group,
      splitType,
      splits
    });

    res.status(201).json(expense);
  } catch (error) {
    console.error("Add Expense Error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = { addExpense };
