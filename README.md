# Fleming Laboratories – Financial Statement Viewer

A frontend application to display and manage financial statements for Fleming Laboratories Limited.

## Setup Instructions

1. Clone the repository or extract the ZIP
2. Install dependencies:
    * npm install
3. Run the development server:
    * npm run dev
4. Open browser at `http://localhost:5173`

## Tech Stack

- React 18 + Vite
- Tailwind CSS
- Lucide React (for icons)

## Features

- Displays financial data in tabular format across 6 years (2019–2024)
- Sectioned layout — Net Fixed Assets, Capital WIP, Other Non-current Assets, Current Assets
- Add Latest Year Financials button opens a modal form to enter 2025 data
- New 2025 column dynamically appears in the table after submission
- Data persists via localStorage — survives page refresh
- Sidebar toggles on/off via hamburger menu

## Assumptions

- Data persistence is handled via localStorage, no backend required
- Subtotals (Total Net Fixed Assets, Total Current Assets etc.) are auto-calculated from form inputs on submission
- Only one additional year (31 MAR 2025) can be added
- All form fields default to 0 if left empty