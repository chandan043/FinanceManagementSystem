import React, { useEffect, useState } from 'react';
import { fetchExpenses } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const ExpenseList = () => {
    const [expenses, setExpenses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const { user } = useAuth();

    useEffect(() => {
        const getExpenses = async () => {
            if (!user || !user.email) {
                setError('No authenticated user');
                setLoading(false);
                return;
            }
            try {
                const data = await fetchExpenses(user.email);
                setExpenses(data || []);
            } catch (err) {
                setError(err.message || String(err));
            } finally {
                setLoading(false);
            }
        };

        getExpenses();
    }, [user]);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <div>
            <h2>Expense List</h2>
            <ul>
                {expenses.map(expense => (
                    <li key={expense.id}>
                        {expense.description}: ${expense.amount}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default ExpenseList;