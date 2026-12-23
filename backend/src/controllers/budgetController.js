const Budget = require("../models/Budget");

const saveBudget = async (req, res) => {
    try {
        const { category, amount, month, year } = req.body;

        if (!category || amount === undefined || !month || !year) {
            return res.status(400).json({
                message: "All budget fields are required."
            });
        }

        if (
            !Number.isFinite(Number(amount)) ||
            Number(amount) <= 0 ||
            !Number.isInteger(Number(month)) ||
            Number(month) < 1 ||
            Number(month) > 12 ||
            !Number.isInteger(Number(year)) ||
            Number(year) < 2000
        ) {
            return res.status(400).json({
                message: "Please enter valid budget details."
            });
        }

        const budget = await Budget.findOneAndUpdate(
            {
                user: req.user.id,
                category: category.trim(),
                month: Number(month),
                year: Number(year)
            },
            { amount: Number(amount) },
            {
                new: true,
                upsert: true,
                runValidators: true
            }
        );

        res.status(200).json({
            message: "Budget saved successfully!",
            budget
        });
    } catch (error) {
        res.status(500).json({
            message: "Unable to save budget."
        });
    }
};

const getBudgets = async (req, res) => {
    try {
        const budgets = await Budget.find({
            user: req.user.id
        }).sort({ year: -1, month: -1 });

        res.status(200).json(budgets);
    } catch (error) {
        res.status(500).json({
            message: "Unable to fetch budgets."
        });
    }
};

module.exports = {
    saveBudget,
    getBudgets
};