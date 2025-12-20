const mongoose = require("mongoose");

const expenseSchema = new mongoose.Schema({
  description: String,
  amount: Number,

  paidBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  group: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Group",
    required: true
  },

  splitType: {
    type: String,
    enum: ["EQUAL", "EXACT", "PERCENT"],
    required: true
  },

  splits: [
    {
      user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
      amount: Number
    }
  ]
}, { timestamps: true });

module.exports = mongoose.model("Expense", expenseSchema);
