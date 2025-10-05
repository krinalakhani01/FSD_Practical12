const express = require("express");
const router = express.Router();

router.get("/calculator", (req, res) => {
  res.render("index", { error: null, result: null });
});

router.post("/calculate", (req, res) => {
  const num1 = parseFloat(req.body.num1);
  const num2 = parseFloat(req.body.num2);
  const operation = req.body.operation;

  if (isNaN(num1) || isNaN(num2)) {
    return res.render("index", { error: "⚠️ Please enter valid numbers!", result: null });
  }

  let result;
  switch (operation) {
    case "add":
      result = num1 + num2;
      break;
    case "subtract":
      result = num1 - num2;
      break;
    case "multiply":
      result = num1 * num2;
      break;
    case "divide":
      if (num2 === 0) {
        return res.render("index", { error: "🚫 Cannot divide by zero!", result: null });
      }
      result = num1 / num2;
      break;
    default:
      return res.render("index", { error: "❌ Invalid operation!", result: null });
  }

  res.render("index", { error: null, result });
});

module.exports = router;
