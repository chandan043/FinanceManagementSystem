import React, { useEffect, useState } from 'react';
import { fetchGoals } from '../../services/api';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const GoalList = () => {
    const navigate = useNavigate();
    const [goals, setGoals] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const { user } = useAuth();

    useEffect(() => {
        const getGoals = async () => {
            if (!user || !user.email) {
                setError('No authenticated user');
                setLoading(false);
                return;
            }

            try {
                setLoading(true);
                setError(null);
                const data = await fetchGoals(user.email);
                setGoals(data || []);
            } catch (err) {
                setError(err.response?.data?.message || err.message || 'Failed to load goals');
            } finally {
                setLoading(false);
            }
        };

        getGoals();
    }, [user]);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>Error: {error}</div>;
    }

    return (
            <div className="list-container">
                <div className="list-header">
                    <h2 className="card-title">Financial Goals</h2>
                    <Link
                        to="/goals/new"
                        className="add-button"
                        aria-label="Add goal"
                        onClick={() => {
                            console.log('Navigate to /goals/new');
                            try {
                                navigate('/goals/new');
                            } catch (e) {}
                        }}
                    >
                        +
                    </Link>
                </div>
            <ul>
                {goals.map(goal => (
                    <li key={goal.id}>{goal.name} - {goal.targetAmount}</li>
                ))}
            </ul>
        </div>
    );
};

export default GoalList;