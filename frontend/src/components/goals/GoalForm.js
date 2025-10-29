import React, { useState } from 'react';
import { createGoal } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const GoalForm = () => {
    const [goal, setGoal] = useState('');
    const [description, setDescription] = useState('');
    const [status, setStatus] = useState('active');
    const [targetAmount, setTargetAmount] = useState('');
    const [targetDate, setTargetDate] = useState('');
    const [error, setError] = useState('');

    const { user } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!goal || !targetAmount || !targetDate || !status) {
            setError('Please fill in all required fields');
            return;
        }
        if (!user || !user.email) {
            setError('Not authenticated');
            return;
        }
        
        // Validate target date is in the future
        const selectedDate = new Date(targetDate);
        const today = new Date();
        if (selectedDate <= today) {
            setError('Target date must be in the future');
            return;
        }

        const payload = {
            name: goal,
            status: status,
            targetAmount: parseFloat(targetAmount),
            targetDate: targetDate,
        };

        try {
            // call API with user email and goal payload
            await createGoal(user.email, payload);
            setGoal('');
            setDescription('');
            setStatus('active');
            setTargetAmount('');
            setTargetDate('');
            setError('');
            try { window.dispatchEvent(new Event('data-updated')); } catch (e) {}
            navigate('/goals');
        } catch (err) {
            // surface server error message when available
            const serverMessage = err?.response?.data?.message || err?.message || 'Failed to create goal';
            setError(serverMessage);
            console.error('Create goal error:', err);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2>Set Financial Goal</h2>
            {error && <p className="error" style={{ color: 'red', marginBottom: '10px' }}>{error}</p>}
            <div>
                <label htmlFor="goal">Goal Name:</label>
                <input
                    type="text"
                    id="goal"
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    required
                />
            </div>
            <div>
                <label htmlFor="targetAmount">Target Amount:</label>
                <input
                    type="number"
                    id="targetAmount"
                    value={targetAmount}
                    onChange={(e) => setTargetAmount(e.target.value)}
                    required
                />
            </div>
            <div>
                <label htmlFor="targetDate">Target Date:</label>
                <input
                    type="date"
                    id="targetDate"
                    value={targetDate}
                    onChange={(e) => setTargetDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    required
                />
            </div>
            <div>
                <label htmlFor="status">Status:</label>
                <select
                    id="status"
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    required
                >
                    <option value="active">Active</option>
                    <option value="completed">Completed</option>
                    <option value="paused">Paused</option>
                </select>
            </div>
            <button type="submit">Add Goal</button>
        </form>
    );
};

export default GoalForm;