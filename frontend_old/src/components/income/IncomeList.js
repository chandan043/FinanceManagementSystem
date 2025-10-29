import React, { useEffect, useState } from 'react';
import { fetchIncomeData } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const IncomeList = () => {
    const [incomeEntries, setIncomeEntries] = useState([]);

    const { user } = useAuth();

    useEffect(() => {
        const getIncomeData = async () => {
            if (!user || !user.email) return;
            try {
                const data = await fetchIncomeData(user.email);
                setIncomeEntries(data || []);
            } catch (e) {
                console.error('Failed to load income data', e);
            }
        };

        getIncomeData();
    }, [user]);

    return (
        <div>
            <h2>Income List</h2>
            <ul>
                {incomeEntries.map((income) => (
                    <li key={income.id}>
                        {income.source}: ${income.amount} on {new Date(income.date).toLocaleDateString()}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default IncomeList;