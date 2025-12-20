const express = require("express");
const router = express.Router();
const {
  createGroup,
  getGroup,
  getGroupBalances
} = require("../controllers/groupController");

router.post("/", createGroup);
router.get("/:id", getGroup);
router.get("/:groupId/balances", getGroupBalances);

module.exports = router;
