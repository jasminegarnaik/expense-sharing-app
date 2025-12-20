const calculateSplits = ({ amount, splitType, participants, splitValues }) => {
  let splits = [];

  if (splitType === "EQUAL") {
    const share = amount / participants.length;
    participants.forEach(user => {
      splits.push({ user, amount: share });
    });
  }

  if (splitType === "EXACT") {
    splitValues.forEach(s => {
      splits.push({ user: s.user, amount: s.amount });
    });
  }

  if (splitType === "PERCENT") {
    splitValues.forEach(s => {
      splits.push({
        user: s.user,
        amount: (s.percent / 100) * amount
      });
    });
  }

  return splits;
};

module.exports = { calculateSplits };
