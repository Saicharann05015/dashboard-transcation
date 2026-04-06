# Zorvyn Finance Dashboard - Intern Assignment

Hi! This is my submission for the Frontend Developer Intern assignment at Zorvyn. I built a finance tracking dashboard using React and Vite. 

## Features that I added:
- **Main Dashboard**: Shows total balance, income, and expenses using cards. I also added a trend chart (Area chart) and a pie chart for expenses.
- **Transactions Table**: A simple table that lists all recent transactions. I implemented a search bar so you can look for specific names/categories, and a dropdown to filter by income/expense.
- **Role Switching**: There's a dropdown at the top right to switch between Admin and Viewer. If you are an Admin, you get an "Add New" button to add transactions. Viewers only see data.
- **Insights**: Added a small section showing the highest expense category and a general healthy/unhealthy message based on the balance.
- **State Management**: Used React hooks like `useState` and `useEffect` to save everything to `localStorage` so it doesn't disappear when you refresh!

## Tech Stack
- React (bootstrapped with Vite)
- Vanilla CSS for styling (decided to write my own styles to keep it flexible)
- Recharts for the charts
- Lucide React for some nice icons

## How to run the project
1. Make sure you have Node installed.
2. Run `npm install` to get the dependencies.
3. Run `npm run dev` to start the local server.
4. Open the localhost link in your browser.

Thanks for checking out my work! I tried to keep the code organized by splitting components into different folders (like layout, dashboard, etc.). Let me know if you have any questions!
