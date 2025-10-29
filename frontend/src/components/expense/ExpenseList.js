import React, { useEffect, useState } from 'react';
import { fetchExpenses } from '../../services/api';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const ExpenseList = () => {
    const navigate = useNavigate();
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
                setLoading(true);
                setError(null);
                const data = await fetchExpenses(user.email);
                console.log('Fetched expenses:', data); // Debug log
                if (Array.isArray(data)) {
                    setExpenses(data);
                } else {
                    console.error('Invalid data format:', data);
                    setError('Invalid data format received');
                }
            } catch (err) {
                console.error('Error fetching expenses:', err);
                setError(err.response?.data?.message || err.message || 'Failed to load expenses');
            } finally {
                setLoading(false);
            }
        };

        getExpenses();
    }, [user]);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <div className="list-container">
            <div className="list-header">
                <h2 className="card-title">Expense List</h2>
                <Link
                    to="/expenses/new"
                    className="add-button"
                    aria-label="Add expense"
                    onClick={() => {
                        console.log('Navigate to /expenses/new');
                        try {
                            navigate('/expenses/new');
                        } catch (e) {
                            /* ignore - Link should handle navigation */
                        }
                    }}
                >
                    +
                </Link>
            </div>
            {expenses.length === 0 ? (
                <div className="list-item">No expenses found</div>
            ) : (
                <div>
                    {expenses.map(expense => (
                        <div key={expense.id || `${expense.description}-${expense.amount}`} className="list-item">
                            <div className="item-title">{expense.description || expense.name}</div>
                            <div className="item-amount expense">{`$${expense.amount}`}</div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default ExpenseList;