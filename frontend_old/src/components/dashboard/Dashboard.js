import React, { useEffect, useState } from 'react';
import { fetchExpenses, fetchGoals } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const Dashboard = () => {
    const [expenses, setExpenses] = useState([]);
    const [goals, setGoals] = useState([]);

    const { user } = useAuth();

    useEffect(() => {
        const loadData = async () => {
            if (!user || !user.email) return; // wait for login
            try {
                const fetchedExpenses = await fetchExpenses(user.email);
                const fetchedGoals = await fetchGoals(user.email);
                setExpenses(fetchedExpenses || []);
                setGoals(fetchedGoals || []);
            } catch (e) {
                console.error('Failed to load dashboard data', e);
            }
        };

        loadData();
    }, [user]);

    return (
        <div>
            <h1>Dashboard</h1>
            <h2>Expenses</h2>
            <ul>
                {expenses.map(expense => (
                    <li key={expense.id}>{expense.description}: ${expense.amount}</li>
                ))}
            </ul>
            <h2>Goals</h2>
            <ul>
                {goals.map(goal => (
                    <li key={goal.id}>{goal.name}: ${goal.targetAmount}</li>
                ))}
            </ul>
        </div>
    );
};

export default Dashboard;