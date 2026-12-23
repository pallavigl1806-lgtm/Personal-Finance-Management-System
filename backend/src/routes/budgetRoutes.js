const express = require("express");
const router = express.Router();

const {
    saveBudget,
    getBudgets
} = require("../controllers/budgetController");

const authMiddleware = require("../middleware/authMiddleware");

router.use(authMiddleware);

router.post("/", saveBudget);
router.get("/", getBudgets);

module.exports = router;