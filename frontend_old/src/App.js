import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import Dashboard from './components/dashboard/Dashboard';
import ExpenseForm from './components/expense/ExpenseForm';
import ExpenseList from './components/expense/ExpenseList';
import GoalForm from './components/goals/GoalForm';
import GoalList from './components/goals/GoalList';
import IncomeForm from './components/income/IncomeForm';
import IncomeList from './components/income/IncomeList';
import './styles/index.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/expenses/new" element={<ExpenseForm />} />
          <Route path="/expenses" element={<ExpenseList />} />
          <Route path="/goals/new" element={<GoalForm />} />
          <Route path="/goals" element={<GoalList />} />
          <Route path="/income/new" element={<IncomeForm />} />
          <Route path="/income" element={<IncomeList />} />
          <Route path="/" element={<Dashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
