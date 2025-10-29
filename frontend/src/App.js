import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import Dashboard from './components/dashboard/Dashboard';
import ExpenseForm from './components/expense/ExpenseForm';
import ExpenseList from './components/expense/ExpenseList';
import GoalForm from './components/goals/GoalForm';
import GoalList from './components/goals/GoalList';
import IncomeForm from './components/income/IncomeForm';
import IncomeList from './components/income/IncomeList';
import './App.css';

function Navigation() {
  const { user, logout } = useAuth();
  
  return user ? (
    <header className="nav-header">
      <div className="nav-container">
        <Link to="/" className="nav-brand">Finance Manager</Link>
        <nav className="nav-links">
          <Link to="/dashboard" className="nav-link">Dashboard</Link>
          <Link to="/expenses" className="nav-link">Expenses</Link>
          <Link to="/income" className="nav-link">Income</Link>
          <Link to="/goals" className="nav-link">Goals</Link>
          <button onClick={logout} className="nav-link" style={{ border: 'none', background: 'none', cursor: 'pointer' }}>
            Logout
          </button>
        </nav>
      </div>
    </header>
  ) : null;
}

function AppRoutes() {
  const { user } = useAuth();

  return (
    <Routes>
      <Route path="/login" element={!user ? <Login /> : <Navigate to="/dashboard" replace />} />
      <Route path="/register" element={!user ? <Register /> : <Navigate to="/dashboard" replace />} />
      {user ? (
        <>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/expenses/new" element={<ExpenseForm />} />
          <Route path="/expenses" element={<ExpenseList />} />
          <Route path="/goals/new" element={<GoalForm />} />
          <Route path="/goals" element={<GoalList />} />
          <Route path="/income/new" element={<IncomeForm />} />
          <Route path="/income" element={<IncomeList />} />
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
        </>
      ) : (
        <Route path="*" element={<Navigate to="/login" replace />} />
      )}
    </Routes>
  );
}

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navigation />
        <AppRoutes />
      </div>
    </Router>
  );
}

export default App;
