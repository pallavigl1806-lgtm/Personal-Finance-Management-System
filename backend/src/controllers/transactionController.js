
const Transaction = require("../models/Transaction");

// VALIDATION FUNCTION
const validateTransaction = (data, isUpdate = false) => {
    const { title, amount, type, category, date } = data;

    if (!isUpdate && (!title || amount === undefined || !type || !category || !date)) {
        return "Please fill all required fields";
    }

    if (amount !== undefined &&
        (!Number.isFinite(Number(amount)) || Number(amount) <= 0)) {
        return "Amount must be greater than zero";
    }

    if (type !== undefined && !["income", "expense"].includes(type)) {
        return "Type must be income or expense";
    }

    if (title !== undefined && !String(title).trim()) {
        return "Title cannot be empty";
    }

    if (category !== undefined && !String(category).trim()) {
        return "Category cannot be empty";
    }

    if (date !== undefined && (
        !date || Number.isNaN(Date.parse(date))
    )) {
        return "Please provide a valid transaction date";
    }

    return null;
};

// ADD TRANSACTION
const addTransaction = async (req, res) => {
    try {
        const { title, amount, type, category, date, description } = req.body;

        const validationError = validateTransaction(req.body);

        if (validationError) {
            return res.status(400).json({ message: validationError });
        }

        const transaction = await Transaction.create({
            user: req.user.id,
            title: title.trim(),
            amount: Number(amount),
            type,
            category: category.trim(),
            date,
            description
        });

        res.status(201).json({
            message: "Transaction added successfully",
            transaction
        });

    } catch (error) {
        res.status(500).json({ message: "Failed to add transaction" });
    }
};

// GET USER TRANSACTIONS
const getTransactions = async (req, res) => {
    try {
        const transactions = await Transaction.find({
            user: req.user.id
        }).sort({ date: -1 });

        res.status(200).json(transactions);

    } catch (error) {
        res.status(500).json({ message: "Failed to fetch transactions" });
    }
};

// UPDATE TRANSACTION
const updateTransaction = async (req, res) => {
    try {
        const allowedFields = [
            "title", "amount", "type", "category", "date", "description"
        ];

        const updates = {};

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        }

        const validationError = validateTransaction(updates, true);

        if (validationError) {
            return res.status(400).json({ message: validationError });
        }

        if (updates.title !== undefined) {
            updates.title = updates.title.trim();
        }

        if (updates.category !== undefined) {
            updates.category = updates.category.trim();
        }

        if (updates.amount !== undefined) {
            updates.amount = Number(updates.amount);
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                message: "No valid fields provided for update"
            });
        }

        const transaction = await Transaction.findOneAndUpdate(
            { _id: req.params.id, user: req.user.id },
            { $set: updates },
            { new: true, runValidators: true }
        );

        if (!transaction) {
            return res.status(404).json({
                message: "Transaction not found"
            });
        }

        res.status(200).json({
            message: "Transaction updated successfully",
            transaction
        });

    } catch (error) {
        res.status(400).json({ message: "Failed to update transaction" });
    }
};

// DELETE TRANSACTION
const deleteTransaction = async (req, res) => {
    try {
        const transaction = await Transaction.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        });

        if (!transaction) {
            return res.status(404).json({
                message: "Transaction not found"
            });
        }

        res.status(200).json({
            message: "Transaction deleted successfully"
        });

    } catch (error) {
        res.status(400).json({ message: "Failed to delete transaction" });
    }
};

module.exports = {
    addTransaction,
    getTransactions,
    updateTransaction,
    deleteTransaction
};
