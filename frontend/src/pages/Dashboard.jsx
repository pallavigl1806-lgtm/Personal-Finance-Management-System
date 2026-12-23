import { useEffect, useState } from "react";
import api from "../services/api";
import {
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Tooltip
} from "recharts";
import { useAuth } from "../context/AuthContext";

function Dashboard() {
    const { user } = useAuth();

    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchTransactions = async () => {
            try {
                const response = await api.get("/transactions");
                setTransactions(response.data);
            } catch (err) {
                setError("Unable to load transactions.");
            } finally {
                setLoading(false);
            }
        };

        fetchTransactions();
    }, []);

    const income = transactions
        .filter(item => item.type === "income")
        .reduce((total, item) => total + item.amount, 0);

    const expenses = transactions
        .filter(item => item.type === "expense")
        .reduce((total, item) => total + item.amount, 0);

    const balance = income - expenses;

    const chartData = [
        { name: "Income", value: income },
        { name: "Expenses", value: expenses }
    ];

    const COLORS = ["#16a34a", "#ef4444"];

    if (loading) return <h2>Loading dashboard...</h2>;

    return (
        <div className="dashboard">
            <h1>Welcome, {user?.name || "User"}!</h1>
            <p>Here's your financial overview.</p>

            {error && <p className="error">{error}</p>}

            <div className="summary-cards">
                <div className="summary-card">
                    <h3>Total Income</h3>
                    <h2>₹{income.toLocaleString("en-IN")}</h2>
                </div>

                <div className="summary-card">
                    <h3>Total Expenses</h3>
                    <h2>₹{expenses.toLocaleString("en-IN")}</h2>
                </div>

                <div className="summary-card">
                    <h3>Current Balance</h3>
                    <h2>₹{balance.toLocaleString("en-IN")}</h2>
                </div>
            </div>

            <div className="dashboard-chart">
                <h2>Income vs Expenses</h2>

                {income === 0 && expenses === 0 ? (
                    <p>Add transactions to see your chart.</p>
                ) : (
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie
                                data={chartData}
                                dataKey="value"
                                nameKey="name"
                                outerRadius={100}
                                label
                            >
                                {chartData.map((entry, index) => (
                                    <Cell
                                        key={entry.name}
                                        fill={COLORS[index]}
                                    />
                                ))}
                            </Pie>
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                )}
            </div>

            <div className="recent-transactions">
                <h2>Recent Transactions</h2>

                {transactions.length === 0 ? (
                    <p>No transactions available.</p>
                ) : (
                    transactions.slice(0, 5).map(item => (
                        <div className="transaction-item" key={item._id}>
                            <div>
                                <strong>{item.title}</strong>
                                <p>{item.category}</p>
                            </div>

                            <strong>
                                {item.type === "income" ? "+" : "-"}
                                ₹{item.amount.toLocaleString("en-IN")}
                            </strong>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default Dashboard;