# TickTock Timesheet Management

A modern React-based Timesheet Management application built as part of a frontend assessment.

---

# Tech Stack

- React 19
- Vite
- React Router DOM
- Tailwind CSS v4
- React Data Table Component
- React Icons

---

# Features

## Authentication

- Dummy Login Authentication
- Session Storage based authentication
- Protected Routes
- Remember Me support

## Timesheet Dashboard

- Weekly Timesheet Listing
- Date Range Filter
- Status Filter
- Sorting
- Pagination
- Responsive Data Table

## Week Detail Page

- View weekly entries
- Entries grouped by date
- Weekly progress indicator
- Add New Task
- Edit Task
- Delete Task

## Task Management

- Create Task
- Update Task
- Project Selection
- Work Type Selection
- Task Description
- Hours Counter

## API Architecture

The application follows a layered architecture.

Components
    ↓
Services
    ↓
API
    ↓
Mock API
    ↓
Mock Data

Components never access mock data directly.

---

# Folder Structure

src/

api/
components/
hooks/
layouts/
mocks/
pages/
routes/
services/
utils/
assets/

---

# Setup Instructions

## 1. Clone Repository

bash
git clone <repository-url>


## 2. Install Dependencies

bash
npm install

## 3. Run Development Server

bash
npm run dev

## 4. Build

bash
npm run build

---

# Login Credentials

Email:

admin@test.com

Password:

Admin@123

---

# Frameworks / Libraries Used

- React
- Vite
- React Router DOM
- Tailwind CSS v4
- React Data Table Component
- React Icons

---

# Mock Data

The application uses local mock data to simulate backend APIs.

Mock APIs include:

- Login
- Weekly Timesheets
- Week Details
- Create Task
- Update Task
- Delete Task

All APIs use Promises with artificial delay to simulate real network requests.

---

# Assumptions

- Authentication is mocked.
- Session Storage is used to store the authentication token.
- No real backend is connected.
- Weekly target hours are 40.
- Status is calculated using total weekly hours.
- Hours per task are limited between 0 and 24.
- All data is stored locally for demonstration purposes.

---

# Design Decisions

- Component-based architecture
- Reusable UI components
- API layer separated from UI
- Centralized theme variables
- Responsive layout
- Production-style folder structure

---

# Time Spent

Approximately **10–14 hours** including:

- Project setup
- Authentication
- API architecture
- Timesheet Dashboard
- Week Detail Page
- Reusable components
- Responsive UI
- Testing
- Code cleanup

---

# Future Improvements

- Real backend integration
- JWT Authentication
- Role-based access
- Unit Testing
- Dark Mode
- Search functionality
- Export Timesheets
- Calendar View