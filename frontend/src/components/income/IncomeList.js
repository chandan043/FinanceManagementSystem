import React, { useEffect, useState } from 'react';
import { fetchIncomeData } from '../../services/api';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const IncomeList = () => {
    const navigate = useNavigate();
    const [incomeEntries, setIncomeEntries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const { user } = useAuth();

    useEffect(() => {
        const getIncomeData = async () => {
            if (!user || !user.email) {
                setError('No authenticated user');
                setLoading(false);
                return;
            }
            try {
                setLoading(true);
                setError(null);
                const data = await fetchIncomeData(user.email);
                console.log('Fetched income:', data); // Debug log
                if (Array.isArray(data)) {
                    setIncomeEntries(data);
                } else {
                    console.error('Invalid data format:', data);
                    setError('Invalid data format received');
                }
            } catch (err) {
                console.error('Error fetching income:', err);
                setError(err.response?.data?.message || err.message || 'Failed to load income data');
            } finally {
                setLoading(false);
            }
        };

        getIncomeData();
    }, [user]);

    if (loading) return <div className="list-container">Loading...</div>;
    if (error) return <div className="list-container error-message">{error}</div>;
    
    return (
        <div className="list-container">
            <div className="list-header">
                <h2 className="card-title">Income List</h2>
                <Link
                    to="/income/new"
                    className="add-button"
                    aria-label="Add income"
                    onClick={() => console.log('Navigate to /income/new')}
                >
                    +
                </Link>
            </div>
            {incomeEntries.length === 0 ? (
                <div className="list-item">No income entries found</div>
            ) : (
                <div>
                    {incomeEntries.map((income) => (
                        <div key={income.id || `${income.source}-${income.amount}`} className="list-item">
                            <div>
                                <div className="item-title">{income.source}</div>
                                <div className="text-sm text-gray-500">
                                    {new Date(income.date).toLocaleDateString()}
                                </div>
                            </div>
                            <div className="item-amount">{`$${income.amount}`}</div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default IncomeList;