
import { useEffect, useState } from "react";
import api from "../services/api";

function Budget() {
    const [budgets, setBudgets] = useState([]);
    const [category, setCategory] = useState("");
    const [amount, setAmount] = useState("");
    const [month, setMonth] = useState(new Date().getMonth() + 1);
    const [year, setYear] = useState(new Date().getFullYear());
    const [transactions, setTransactions] = useState([]);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const fetchData = async () => {
        try {
            const budgetResponse = await api.get("/budgets");
            const transactionResponse = await api.get("/transactions");

            setBudgets(budgetResponse.data);
            setTransactions(transactionResponse.data);
        } catch (err) {
            setError("Unable to load budget information.");
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setMessage("");

        try {
            await api.post("/budgets", {
                category,
                amount: Number(amount),
                month: Number(month),
                year: Number(year)
            });

            setMessage("Budget saved successfully!");
            setCategory("");
            setAmount("");
            await fetchData();
        } catch (err) {
            setError(
                err.response?.data?.message || "Unable to save budget."
            );
        }
    };

    const getSpent = (budget) => {
        return transactions
            .filter((item) => {
                const date = new Date(item.date);

                return (
                    item.type === "expense" &&
                    item.category.toLowerCase() === budget.category.toLowerCase() &&
                    date.getMonth() + 1 === budget.month &&
                    date.getFullYear() === budget.year
                );
            })
            .reduce((total, item) => total + item.amount, 0);
    };

    return (
        <div className="transactions-page">
            <h1>Monthly Budget</h1>
            <p>Set spending limits and monitor your expenses.</p>

            <form className="transaction-form" onSubmit={handleSubmit}>
                <h2>Create Budget</h2>

                {error && <p className="error">{error}</p>}
                {message && <p className="success">{message}</p>}

                <input
                    type="text"
                    placeholder="Category (Food, Travel, Shopping...)"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    required
                />

                <input
                    type="number"
                    placeholder="Monthly budget amount"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    min="0.01"
                    step="0.01"
                    required
                />

                <label>Month</label>
                <select
                    value={month}
                    onChange={(e) => setMonth(e.target.value)}
                >
                    {Array.from({ length: 12 }, (_, i) => (
                        <option key={i + 1} value={i + 1}>
                            {new Date(2000, i).toLocaleString("en-IN", {
                                month: "long"
                            })}
                        </option>
                    ))}
                </select>

                <label>Year</label>
                <input
                    type="number"
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    min="2000"
                    required
                />

                <button type="submit">Save Budget</button>
            </form>

            <div className="transaction-list">
                <h2>Your Budgets</h2>

                {budgets.length === 0 ? (
                    <p>No budgets created yet.</p>
                ) : (
                    budgets.map((budget) => {
                        const spent = getSpent(budget);
                        const percentage = budget.amount > 0
                            ? (spent / budget.amount) * 100
                            : 0;

                        return (
                            <div className="budget-item" key={budget._id}>
                                <h3>{budget.category}</h3>
                                <p>
                                    {budget.month}/{budget.year}
                                </p>

                                <p>
                                    Budget: ₹{budget.amount.toLocaleString("en-IN")}
                                </p>

                                <p>
                                    Spent: ₹{spent.toLocaleString("en-IN")}
                                </p>

                                <p>
                                    Remaining: ₹{(budget.amount - spent).toLocaleString("en-IN")}
                                </p>

                                <div className="budget-progress">
                                    <div
                                        className="budget-progress-fill"
                                        style={{
                                            width: `${Math.min(percentage, 100)}%`,
                                            background: percentage > 100
                                                ? "#dc2626"
                                                : "#2563eb"
                                        }}
                                    />
                                </div>

                                <p>
                                    {percentage.toFixed(1)}% used
                                    {percentage > 100 && " - Budget exceeded!"}
                                </p>
                            </div>
                        );
                    })
                )}
            </div>
        </div>
    );
}

export default Budget;
