import React, { useEffect, useState } from 'react';
import { fetchGoals } from '../../services/api';

const GoalList = () => {
    const [goals, setGoals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const getGoals = async () => {
            try {
                const data = await fetchGoals();
                setGoals(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        getGoals();
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>Error: {error}</div>;
    }

    return (
        <div>
            <h2>Financial Goals</h2>
            <ul>
                {goals.map(goal => (
                    <li key={goal.id}>{goal.name} - {goal.targetAmount}</li>
                ))}
            </ul>
        </div>
    );
};

export default GoalList;