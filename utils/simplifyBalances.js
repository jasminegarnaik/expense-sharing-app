const simplifyBalances = (balances) => {
  const result = {};

  for (let from in balances) {
    for (let to in balances[from]) {
      if (balances[to] && balances[to][from]) {
        const min = Math.min(balances[from][to], balances[to][from]);
        balances[from][to] -= min;
        balances[to][from] -= min;
      }
    }
  }

  for (let from in balances) {
    for (let to in balances[from]) {
      if (balances[from][to] > 0) {
        if (!result[from]) result[from] = {};
        result[from][to] = balances[from][to];
      }
    }
  }

  return result;
};

module.exports = { simplifyBalances };
