# Finance Management System Frontend

This project is the frontend for the Finance Management System, designed to provide a user-friendly interface for managing financial data. It interacts with the backend to handle user authentication, expenses, income, and financial goals.

## Project Structure

- **src/**: Contains all the source code for the application.
  - **components/**: Contains React components for different functionalities.
    - **auth/**: Components for user authentication.
      - `Login.js`: Handles user login.
      - `Register.js`: Handles user registration.
    - **dashboard/**: Displays user-specific data.
      - `Dashboard.js`: Shows expenses and goals.
    - **expense/**: Components related to expenses.
      - `ExpenseForm.js`: Form for adding new expenses.
      - `ExpenseList.js`: Displays a list of expenses.
    - **goals/**: Components related to financial goals.
      - `GoalForm.js`: Form for setting financial goals.
      - `GoalList.js`: Displays a list of goals.
    - **income/**: Components related to income.
      - `IncomeForm.js`: Form for adding new income.
      - `IncomeList.js`: Displays a list of income entries.
  - **services/**: Contains API call functions.
    - `api.js`: Functions for interacting with the backend.
  - **utils/**: Contains utility constants.
    - `constants.js`: Application-wide constants.
  - **context/**: Contains context providers.
    - `AuthContext.js`: Provides authentication state.
  - **styles/**: Contains global styles.
    - `index.css`: Global CSS styles.
  - `App.js`: Main application component.
  - `index.js`: Entry point of the application.
  
- **public/**: Contains public assets.
  - `index.html`: Main HTML file for the application.

- **package.json**: Configuration file for npm, listing dependencies and scripts.

## Getting Started

1. Clone the repository.
2. Navigate to the project directory.
3. Run `npm install` to install dependencies.
4. Run `npm start` to start the development server.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.

## License

This project is licensed under the MIT License.