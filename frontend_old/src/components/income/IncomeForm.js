import React, { useState } from 'react';
import { createIncome } from '../../services/api';

const IncomeForm = () => {
    const [incomeData, setIncomeData] = useState({
        source: '',
        amount: '',
        date: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setIncomeData({
            ...incomeData,
            [name]: value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await createIncome(incomeData);
            // Optionally reset the form or provide feedback
            setIncomeData({ source: '', amount: '', date: '' });
        } catch (error) {
            console.error('Error creating income:', error);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor="source">Source:</label>
                <input
                    type="text"
                    id="source"
                    name="source"
                    value={incomeData.source}
                    onChange={handleChange}
                    required
                />
            </div>
            <div>
                <label htmlFor="amount">Amount:</label>
                <input
                    type="number"
                    id="amount"
                    name="amount"
                    value={incomeData.amount}
                    onChange={handleChange}
                    required
                />
            </div>
            <div>
                <label htmlFor="date">Date:</label>
                <input
                    type="date"
                    id="date"
                    name="date"
                    value={incomeData.date}
                    onChange={handleChange}
                    required
                />
            </div>
            <button type="submit">Add Income</button>
        </form>
    );
};

export default IncomeForm;