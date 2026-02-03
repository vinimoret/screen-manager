const express = require("express");
const User = require("../models/user");

const router = express.Router();

router.post("/user", async (req, res) => {
  const { userName, password } = req.body;
  try {
    const customer = await User.findOne({
      where: { userName, password },
    });
    if (!customer) {
      return res.status(404).send("Username and Password Incorrect");
    }
    res.json(customer);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch customer record" });
  }
});

module.exports = router;
