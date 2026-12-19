# RoomLedger — Room Rent & Expense Tracker (Frontend UI Only)

A modern, responsive SaaS dashboard web application for tracking shared room rent, electricity bills, water charges, WiFi, groceries, and household expenses in Indian Rupees (₹).

> **Frontend Only**: No backend, database, Express server, MongoDB, or external APIs. Authentication and expense CRUD operations run purely with React state, Context API, mock data, and `localStorage` persistence.

## Tech Stack

- **React 18** + **Vite 5**
- **Tailwind CSS 3**
- **React Router DOM 6**
- **Lucide React Icons**
- **Recharts** (Bar, Pie/Donut, and Line charts)
- **React Hook Form** (Form state & validation)
- **Sonner** (Toast notifications)

## Features

- **Authentication (Mock)**: Beautiful split-panel Login and Registration pages with password visibility toggles, remember me, validation, quick demo autofill, and mock forgot-password modal.
- **Dashboard**: 6 dynamically calculated summary cards (Total Expenses, Room Rent, Electricity Bill, Water Bill, Food & Groceries, Other Expenses), monthly bar chart, category breakdown donut chart, recent 5 expenses table, and quick action buttons.
- **Add Expense**: Validated entry form with 9 categories, 5 payment methods, roommate suggestions, and optional description. Updates all totals and charts automatically.
- **All Expenses**: Full CRUD table with search, category filter, payment method filter, date filter, sort by date/amount, pagination, View details modal, Edit prefilled modal, and Delete confirmation dialog.
- **Reports & Analytics**: Month/year selectors, yearly & monthly KPIs, bar chart, category pie chart, spending trend line chart, category distribution table, and frontend CSV export.
- **Profile Settings**: Profile avatar, account metadata, editable profile form, mock password change UI, and demo data reset option.

## Demo Login

Use **Fill Demo** on the login page, or sign in with:
- **Email**: `aarav.sharma@roomledger.in`
- **Password**: `password123`

(Any valid email address and 6+ character password will also work in mock demo mode.)

## Running Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```
