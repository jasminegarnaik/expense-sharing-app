const calculateBalances = (expenses) => {
  const balances = {};

  expenses.forEach(exp => {
    const payer = exp.paidBy.toString();

    exp.splits.forEach(split => {
      const user = split.user.toString();
      if (user === payer) return;

      if (!balances[user]) balances[user] = {};
      if (!balances[user][payer]) balances[user][payer] = 0;

      balances[user][payer] += split.amount;
    });
  });

  return balances;
};

module.exports = { calculateBalances };
