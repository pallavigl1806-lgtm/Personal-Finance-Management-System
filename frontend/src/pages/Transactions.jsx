
import { useEffect, useState } from "react";
import api from "../services/api";

function Transactions() {
    const [transactions, setTransactions] = useState([]);
    const [title, setTitle] = useState("");
    const [amount, setAmount] = useState("");
    const [type, setType] = useState("expense");
    const [category, setCategory] = useState("");
    const [description, setDescription] = useState("");

    const [editingId, setEditingId] = useState(null);
    const [search, setSearch] = useState("");
    const [filterType, setFilterType] = useState("all");

    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    // Fetch transactions from database
    const fetchTransactions = async () => {
        try {
            const response = await api.get("/transactions");
            setTransactions(response.data);
        } catch (err) {
            setError("Unable to load transactions.");
        }
    };

    useEffect(() => {
        fetchTransactions();
    }, []);

    // Clear form
    const resetForm = () => {
        setTitle("");
        setAmount("");
        setType("expense");
        setCategory("");
        setDescription("");
        setEditingId(null);
    };

    // Add or update transaction
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setMessage("");

        if (Number(amount) <= 0) {
            setError("Amount must be greater than zero.");
            return;
        }

        const data = {
            title,
            amount: Number(amount),
            type,
            category,
            description
        };

        try {
            if (editingId) {
                await api.put(`/transactions/${editingId}`, data);
                setMessage("Transaction updated successfully!");
            } else {
                await api.post("/transactions", data);
                setMessage("Transaction added successfully!");
            }

            resetForm();
            await fetchTransactions();
        } catch (err) {
            setError(
                err.response?.data?.message || "Operation failed."
            );
        }
    };

    // Load transaction into form for editing
    const handleEdit = (item) => {
        setEditingId(item._id);
        setTitle(item.title);
        setAmount(String(item.amount));
        setType(item.type);
        setCategory(item.category);
        setDescription(item.description || "");
        setMessage("");
        setError("");

        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    // Delete transaction
    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this transaction?"
        );

        if (!confirmed) return;

        try {
            await api.delete(`/transactions/${id}`);
            setMessage("Transaction deleted successfully!");
            await fetchTransactions();
        } catch (err) {
            setError("Unable to delete transaction.");
        }
    };

    // Search and filter transactions
    const filteredTransactions = transactions.filter((item) => {
        const searchText = search.toLowerCase();

        const matchesSearch =
            item.title.toLowerCase().includes(searchText) ||
            item.category.toLowerCase().includes(searchText) ||
            (item.description || "").toLowerCase().includes(searchText);

        const matchesType =
            filterType === "all" || item.type === filterType;

        return matchesSearch && matchesType;
    });

    return (
        <div className="transactions-page">
            <h1>Transactions</h1>
            <p>Manage and track your income and expenses.</p>

            {/* Transaction Form */}
            <form className="transaction-form" onSubmit={handleSubmit}>
                <h2>
                    {editingId ? "Edit Transaction" : "Add New Transaction"}
                </h2>

                {error && <p className="error">{error}</p>}
                {message && <p className="success">{message}</p>}

                <input
                    type="text"
                    placeholder="Transaction title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />

                <input
                    type="number"
                    placeholder="Amount"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    min="0.01"
                    step="0.01"
                    required
                />

                <select
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                >
                    <option value="income">Income</option>
                    <option value="expense">Expense</option>
                </select>

                <input
                    type="text"
                    placeholder="Category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    required
                />

                <input
                    type="text"
                    placeholder="Description (optional)"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />

                <button type="submit">
                    {editingId ? "Update Transaction" : "Add Transaction"}
                </button>

                {editingId && (
                    <button type="button" onClick={resetForm}>
                        Cancel Edit
                    </button>
                )}
            </form>

            {/* Transaction History */}
            <div className="transaction-list">
                <h2>Transaction History</h2>

                {/* Search and Filter */}
                <div className="search-controls">
                    <input
                        type="text"
                        placeholder="Search title, category or description..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                    <select
                        value={filterType}
                        onChange={(e) => setFilterType(e.target.value)}
                    >
                        <option value="all">All Transactions</option>
                        <option value="income">Income Only</option>
                        <option value="expense">Expenses Only</option>
                    </select>
                </div>

                <p>
                    Showing {filteredTransactions.length} of {transactions.length} transactions
                </p>

                {filteredTransactions.length === 0 ? (
                    <p>No matching transactions found.</p>
                ) : (
                    filteredTransactions.map((item) => (
                        <div className="transaction-item" key={item._id}>
                            <div>
                                <strong>{item.title}</strong>
                                <p>
                                    {item.category} | {item.type}
                                </p>
                                {item.description && (
                                    <p>{item.description}</p>
                                )}
                            </div>

                            <strong>
                                {item.type === "income" ? "+" : "-"}
                                ₹{item.amount.toLocaleString("en-IN")}
                            </strong>

                            <button
                                type="button"
                                onClick={() => handleEdit(item)}
                            >
                                Edit
                            </button>

                            <button
                                type="button"
                                onClick={() => handleDelete(item._id)}
                            >
                                Delete
                            </button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default Transactions;
