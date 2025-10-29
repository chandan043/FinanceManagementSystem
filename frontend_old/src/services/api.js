import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/fms';

// User API calls
export const registerUser = async (userData) => {
  return await axios.post(`${API_BASE_URL}/add-user-and-associated-records`, userData);
};

export const deleteUser = async (email) => {
  return await axios.delete(`${API_BASE_URL}/delete-user-and-all-associated-data/${email}`);
};

// Goals API calls
export const createGoal = async (userEmail, goalData) => {
  return await axios.post(`${API_BASE_URL}/create-goal/${userEmail}`, goalData);
};

export const updateGoalStatus = async (userEmail, goalName, status) => {
  return await axios.put(`${API_BASE_URL}/update-goal-status/${userEmail}/${goalName}/${status}`);
};

export const fetchGoals = async (userEmail) => {
  const res = await axios.get(`${API_BASE_URL}/get-goals-progress-of-a-user/${userEmail}`);
  return res.data;
};

export const deleteGoal = async (userEmail, goalName) => {
  return await axios.delete(`${API_BASE_URL}/delete-goal-of-a-user/${userEmail}/${goalName}`);
};

// Income API calls
export const createIncome = async (userEmail, incomeData) => {
  return await axios.post(`${API_BASE_URL}/add-income-source-to-user/${userEmail}`, incomeData);
};

export const updateIncome = async (userEmail, incomeData) => {
  return await axios.put(`${API_BASE_URL}/update-income-by-email/${userEmail}`, incomeData);
};

export const deleteIncome = async (userEmail, source) => {
  return await axios.delete(`${API_BASE_URL}/delete-income-by-email/${userEmail}/${source}`);
};

// Expense API calls
export const createExpense = async (userEmail, expenseData) => {
  return await axios.post(`${API_BASE_URL}/add-expense-to-user/${userEmail}`, expenseData);
};

export const updateExpense = async (userEmail, expenseData) => {
  return await axios.put(`${API_BASE_URL}/update-expense-by-user-email/${userEmail}`, expenseData);
};

export const deleteExpense = async (userEmail, expenseName, targetDate) => {
  return await axios.delete(`${API_BASE_URL}/delete-expense-by-name-and-date/${userEmail}/${expenseName}/${targetDate}`);
};

// Dashboard and Reports API calls
export const getIncomeAndExpenses = async (userEmail, startDate, endDate) => {
  return await axios.get(`${API_BASE_URL}/get-income-and-expenses-by-date-range/${userEmail}/${startDate}/${endDate}`);
};

export const getExpensesByCategory = async (userEmail) => {
  return await axios.get(`${API_BASE_URL}/get-Expenses-percentage-By-Category/${userEmail}`);
};

export const getDashboardStats = async (userEmail) => {
  const res = await axios.get(`${API_BASE_URL}/dashboard/${userEmail}`);
  return res.data;
};

// Fetch all expenses for a user
// Fetch all expenses for a user
export const fetchExpenses = async (userEmail) => {
  const res = await axios.get(`${API_BASE_URL}/get-all-expenses/${userEmail}`);
  return res.data;
};

// Fetch all income data for a user
// Fetch all income data for a user
export const fetchIncomeData = async (userEmail) => {
  const res = await axios.get(`${API_BASE_URL}/get-all-income/${userEmail}`);
  return res.data;
};