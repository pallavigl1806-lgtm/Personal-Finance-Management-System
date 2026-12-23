
import { useEffect, useState } from "react";
import api from "../services/api";
import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    PieChart,
    Pie,
    Cell
} from "recharts";

function Reports() {
    const [transactions, setTransactions] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchTransactions = async () => {
            try {
                const response = await api.get("/transactions");
                setTransactions(response.data);
            } catch (err) {
                setError("Unable to load reports.");
            }
        };

        fetchTransactions();
    }, []);

    const income = transactions
        .filter(item => item.type === "income")
        .reduce((sum, item) => sum + item.amount, 0);

    const expenses = transactions
        .filter(item => item.type === "expense")
        .reduce((sum, item) => sum + item.amount, 0);

    const categoryData = Object.values(
        transactions
            .filter(item => item.type === "expense")
            .reduce((result, item) => {
                result[item.category] = result[item.category] || {
                    name: item.category,
                    value: 0
                };
                result[item.category].value += item.amount;
                return result;
            }, {})
    );

    const COLORS = ["#2563eb", "#16a34a", "#f59e0b", "#dc2626", "#9333ea"];

    return (
        <div className="dashboard">
            <h1>Financial Reports</h1>
            <p>Understand your income and spending patterns.</p>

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
                    <h3>Net Savings</h3>
                    <h2>₹{(income - expenses).toLocaleString("en-IN")}</h2>
                </div>
            </div>

            <div className="dashboard-chart">
                <h2>Income vs Expenses</h2>

                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={[
                        { name: "Income", amount: income },
                        { name: "Expenses", amount: expenses }
                    ]}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="amount" fill="#2563eb" />
                    </BarChart>
                </ResponsiveContainer>
            </div>

            <div className="dashboard-chart">
                <h2>Expenses by Category</h2>

                {categoryData.length === 0 ? (
                    <p>No expense data available.</p>
                ) : (
                    <ResponsiveContainer width="100%" height={300}>
                        <PieChart>
                            <Pie data={categoryData}
                                dataKey="value"
                                nameKey="name"
                                outerRadius={100}
                                label>
                                {categoryData.map((item, index) => (
                                    <Cell key={item.name}
                                        fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                )}
            </div>
        </div>
    );
}

export default Reports;
