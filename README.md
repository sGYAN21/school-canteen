# Edzy School Canteen Prototype

A React-based frontend prototype for a school canteen digital ordering system. Built as a screening task for Edzy.

## Features
- **Snacks Dashboard**: View all available snacks and place orders quickly.
- **Student Directory**: Manage students and create new accounts.
- **Student Profiles**: Detailed view of student information, total spending, and a comprehensive order history.
- **Mock API**: Fully functional simulated backend using `localStorage` to persist data across reloads.
- **Responsive Design**: Mobile-friendly layout using standard modern UI patterns.

## Tech Stack
- **Framework**: React 19 + Vite
- **Routing**: React Router DOM (v6)
- **State & Data Fetching**: TanStack React Query (v5)
- **Forms**: React Hook Form + Zod (for schema validation)
- **Styling**: Tailwind CSS (v4)
- **Icons**: Lucide React

## Setup Instructions
1. **Clone or Extract the Repository**
2. **Install Dependencies**:
   ```bash
   npm install
   ```
3. **Start the Development Server**:
   ```bash
   npm run dev
   ```
4. **Open Application**: Navigate to `http://localhost:5173` in your browser.

## Mock Data Approach
A robust mock API layer (`src/api.js`) was implemented. 
It uses an artificial delay to simulate network latency, and relies on `window.localStorage` to permanently store and update Snacks, Students, and Orders in the browser. Initial seed data is populated on the first run.
