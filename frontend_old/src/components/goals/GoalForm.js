import React, { useState } from 'react';
import { createGoal } from '../../services/api';

const GoalForm = () => {
    const [goal, setGoal] = useState('');
    const [description, setDescription] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!goal || !description) {
            setError('Please fill in all fields');
            return;
        }
        try {
            await createGoal({ goal, description });
            setGoal('');
            setDescription('');
            setError('');
        } catch (err) {
            setError('Failed to create goal');
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2>Set Financial Goal</h2>
            {error && <p className="error">{error}</p>}
            <div>
                <label htmlFor="goal">Goal:</label>
                <input
                    type="text"
                    id="goal"
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                />
            </div>
            <div>
                <label htmlFor="description">Description:</label>
                <textarea
                    id="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />
            </div>
            <button type="submit">Add Goal</button>
        </form>
    );
};

export default GoalForm;