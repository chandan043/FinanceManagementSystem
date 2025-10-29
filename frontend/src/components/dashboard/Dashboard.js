import React, { useEffect, useState, useCallback } from 'react';
import { fetchExpenses, fetchGoals, fetchIncomeData } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import './dashboard.css';

const Dashboard = () => {
    const [expenses, setExpenses] = useState([]);
    const [goals, setGoals] = useState([]);
    const [incomes, setIncomes] = useState([]);

    const [loadingExpenses, setLoadingExpenses] = useState(false);
    const [loadingGoals, setLoadingGoals] = useState(false);
    const [loadingIncomes, setLoadingIncomes] = useState(false);

    const [errorExpenses, setErrorExpenses] = useState(null);
    const [errorGoals, setErrorGoals] = useState(null);
    const [errorIncomes, setErrorIncomes] = useState(null);

    const { user } = useAuth();

    const loadData = useCallback(async () => {
        if (!user || !user.email) return; // wait for login

        // reset errors
        setErrorExpenses(null);
        setErrorGoals(null);
        setErrorIncomes(null);

        try {
            setLoadingExpenses(true);
            setLoadingGoals(true);
            setLoadingIncomes(true);

            const [fetchedExpenses, fetchedGoals, fetchedIncomes] = await Promise.all([
                fetchExpenses(user.email).catch(err => { setErrorExpenses(err?.response?.data?.message || err.message); return []; }),
                fetchGoals(user.email).catch(err => { setErrorGoals(err?.response?.data?.message || err.message); return []; }),
                fetchIncomeData(user.email).catch(err => { setErrorIncomes(err?.response?.data?.message || err.message); return []; })
            ]);

            setExpenses(fetchedExpenses || []);
            setGoals(fetchedGoals || []);
            setIncomes(fetchedIncomes || []);
        } finally {
            setLoadingExpenses(false);
            setLoadingGoals(false);
            setLoadingIncomes(false);
        }
    }, [user]);

    useEffect(() => {
        loadData();

        const handler = () => {
            // reload when receiving external update events (forms dispatch this)
            loadData();
        };

        window.addEventListener('data-updated', handler);
        return () => window.removeEventListener('data-updated', handler);
    }, [user, loadData]);

    const totalIncome = incomes.reduce((s, it) => s + (parseFloat(it.amount) || 0), 0);
    const totalExpenses = expenses.reduce((s, it) => s + (parseFloat(it.amount) || 0), 0);
    const net = totalIncome - totalExpenses;

    return (
        <div className="dashboard-container">
            <h1>Dashboard</h1>

            <div className="cards">
                <div className="card">
                    <h3>Total Income</h3>
                    {loadingIncomes ? <div>Loading...</div> : <div className="amount">{`$${totalIncome.toFixed(2)}`}</div>}
                    {errorIncomes && <div className="error">{errorIncomes}</div>}
                </div>
                <div className="card">
                    <h3>Total Expenses</h3>
                    {loadingExpenses ? <div>Loading...</div> : <div className="amount">{`$${totalExpenses.toFixed(2)}`}</div>}
                    {errorExpenses && <div className="error">{errorExpenses}</div>}
                </div>
                <div className="card">
                    <h3>Net Balance</h3>
                    <div className={`amount ${net < 0 ? 'negative' : 'positive'}`}>{`$${net.toFixed(2)}`}</div>
                </div>
            </div>

            <div className="section">
                <div className="section-header">
                    <h2>Expenses</h2>
                    <button onClick={loadData} className="button">Refresh</button>
                </div>
                {loadingExpenses ? (
                    <div>Loading expenses...</div>
                ) : errorExpenses ? (
                    <div className="error">{errorExpenses}</div>
                ) : (
                    <ul>
                                {expenses.length === 0 ? <li>No expenses found</li> : (
                            expenses.map(expense => (
                                <li key={expense.id}>{expense.description}: {`$${expense.amount}`}</li>
                            ))
                        )}
                    </ul>
                )}
            </div>

            <div className="section">
                <div className="section-header">
                    <h2>Incomes</h2>
                    <button onClick={loadData} className="button">Refresh</button>
                </div>
                {loadingIncomes ? (
                    <div>Loading incomes...</div>
                ) : errorIncomes ? (
                    <div className="error">{errorIncomes}</div>
                ) : (
                    <ul>
                        {incomes.length === 0 ? <li>No incomes found</li> : (
                            incomes.map(inc => (
                                <li key={inc.id}>{inc.source}: {`$${inc.amount}`}</li>
                            ))
                        )}
                    </ul>
                )}
            </div>

            <div className="section">
                <div className="section-header">
                    <h2>Goals</h2>
                    <button onClick={loadData} className="button">Refresh</button>
                </div>
                {loadingGoals ? (
                    <div>Loading goals...</div>
                ) : errorGoals ? (
                    <div className="error">{errorGoals}</div>
                ) : (
                    <ul>
                        {goals.length === 0 ? <li>No goals found</li> : (
                            goals.map(goal => (
                                <li key={goal.id}>{goal.name}: {`$${goal.targetAmount}`}</li>
                            ))
                        )}
                    </ul>
                )}
            </div>
        </div>
    );
};

export default Dashboard;