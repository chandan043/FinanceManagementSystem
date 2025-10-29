import React, { useState } from 'react';
import { createIncome } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const IncomeForm = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [error, setError] = useState('');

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
        if (!user || !user.email) {
            console.error('No authenticated user');
            return;
        }

        const payload = {
            source: incomeData.source,
            amount: parseFloat(incomeData.amount),
            date: incomeData.date
        };

        try {
            await createIncome(user.email, payload);
            // reset the form and navigate back to the income list
            setIncomeData({ source: '', amount: '', date: '' });
            setError('');
            // notify other components (dashboard) to refresh
            try { window.dispatchEvent(new Event('data-updated')); } catch (e) {}
            navigate('/income');
        } catch (error) {
            console.error('Error creating income:', error);
            const errorMessage = error.response?.data?.message || error.message || 'Failed to create income';
            setError(errorMessage);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            {error && <div className="error-message" style={{ color: 'red', marginBottom: '10px' }}>{error}</div>}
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