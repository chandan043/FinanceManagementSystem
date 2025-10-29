import React, { useState } from 'react';
import { createExpense } from '../../services/api';

const ExpenseForm = () => {
    const [expenseData, setExpenseData] = useState({
        title: '',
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
        try {
            await createExpense(expenseData);
            // Optionally reset the form or provide feedback
            setExpenseData({
                title: '',
                amount: '',
                category: '',
                date: ''
            });
        } catch (error) {
            console.error('Error creating expense:', error);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label>Title:</label>
                <input
                    type="text"
                    name="title"
                    value={expenseData.title}
                    onChange={handleChange}
                    required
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