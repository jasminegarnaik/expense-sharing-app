const Group = require("../models/Group");
const Expense = require("../models/Expense");
const { calculateBalances } = require("../utils/balanceCalculator");
const { simplifyBalances } = require("../utils/simplifyBalances");

const createGroup = async (req, res) => {
  const group = await Group.create(req.body);
  res.status(201).json(group);
};

const getGroup = async (req, res) => {
  const group = await Group.findById(req.params.id).populate("members");
  res.json(group);
};

const getGroupBalances = async (req, res) => {
  const expenses = await Expense.find({ group: req.params.groupId });
  const raw = calculateBalances(expenses);
  const simplified = simplifyBalances(raw);

  res.json({
    rawBalances: raw,
    simplifiedBalances: simplified
  });
};

module.exports = {
  createGroup,
  getGroup,
  getGroupBalances
};
