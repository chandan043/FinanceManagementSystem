import React, { useState } from 'react';
import { createExpense } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const ExpenseForm = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [error, setError] = useState('');

    const [expenseData, setExpenseData] = useState({
        name: '',
        amount: '',
        category: '',
        date: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setExpenseData({
            ...expenseData,
            [name]: value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!user || !user.email) {
            console.error('No authenticated user');
            return;
        }

        const payload = {
            name: expenseData.name,
            amount: parseFloat(expenseData.amount),
            date: expenseData.date,
            expenseCategoryDTO: {
                name: expenseData.category
            }
        };

        try {
            await createExpense(user.email, payload);
            // reset the form and navigate back to the expenses list
            setExpenseData({ name: '', amount: '', category: '', date: '' });
            setError('');
            // notify other components (dashboard) to refresh
            try { window.dispatchEvent(new Event('data-updated')); } catch (e) {}
            navigate('/expenses');
        } catch (error) {
            console.error('Error creating expense:', error);
            const errorMessage = error.response?.data?.message || error.message || 'Failed to create expense';
            setError(errorMessage);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            {error && <div className="error" style={{ color: 'red', marginBottom: '1rem' }}>{error}</div>}
            <div>
                <label>Name:</label>
                <input
                    type="text"
                    name="name"
                    value={expenseData.name}
                    onChange={handleChange}
                    required
                    placeholder="Expense name"
                />
            </div>
            <div>
                <label>Amount:</label>
                <input
                    type="number"
                    name="amount"
                    value={expenseData.amount}
                    onChange={handleChange}
                    required
                />
            </div>
            <div>
                <label>Category:</label>
                <input
                    type="text"
                    name="category"
                    value={expenseData.category}
                    onChange={handleChange}
                    required
                />
            </div>
            <div>
                <label>Date:</label>
                <input
                    type="date"
                    name="date"
                    value={expenseData.date}
                    onChange={handleChange}
                    required
                />
            </div>
            <button type="submit">Add Expense</button>
        </form>
    );
};

export default ExpenseForm;