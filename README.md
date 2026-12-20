# CareerTrack – Internship & Job Application Tracker

A full-stack MERN application that helps students organize, track, and manage their internship and job applications in one place.

## Problem Statement

Students often apply to multiple internships and jobs across different platforms. Keeping track of company details, application dates, statuses, and interview progress can become difficult.

CareerTrack provides a centralized dashboard to manage applications, monitor progress, and keep all application details organized.

## Features

- Dashboard with application statistics.
- Add, view, edit, and delete applications.
- Track application statuses such as Applied, Interview, Selected, and Rejected.
- Search applications by company or role.
- Filter and sort application records.
- View individual application details.
- Frontend and backend form validation.
- Centralized API error handling.
- MongoDB schema validation.
- Responsive interface for desktop and mobile.
- Persistent data storage using MongoDB Atlas.

## Project Highlights

- Built using a modular client-server architecture.
- Implemented REST APIs for application management.
- Integrated MongoDB Atlas for persistent data storage.
- Used reusable React components.
- Added backend automated testing with Jest and Supertest.
- Improved confirmation dialog keyboard accessibility.

## Technology Stack

### Frontend
- React
- Vite
- React Router
- Axios
- React Hot Toast
- CSS

### Backend
- Node.js
- Express.js
- Mongoose

### Database
- MongoDB Atlas

### Testing
- Jest
- Supertest

### Development Tool
- CodeZero (VS Code AI development extension)

## Project Architecture

CareerTrack follows a client-server architecture.

1. **React Frontend:** Provides the user interface and allows users to manage applications.
2. **Express Backend:** Handles HTTP requests and exposes REST API endpoints.
3. **Controllers:** Process application requests and implement application logic.
4. **Middleware:** Validates incoming data and handles errors.
5. **Mongoose Models:** Define the application schema and interact with MongoDB.
6. **MongoDB Atlas:** Stores application records persistently.

## API Endpoints

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Check API health |
| GET | `/applications` | Retrieve all applications |
| GET | `/applications/stats` | Retrieve dashboard statistics |
| GET | `/applications/:id` | Retrieve an application by ID |
| POST | `/applications` | Create a new application |
| PUT | `/applications/:id` | Update an application |
| DELETE | `/applications/:id` | Delete an application |

### Application Query Parameters

The applications endpoint supports:

- `search` – Search by company or role.
- `status` – Filter by application status.
- `sort` – Sort by newest or oldest.
- `limit` – Limit the number of returned records, with a maximum of 100.

## Project Structure

```text
CareerTrack/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── services/
│   │   └── utils/
│   ├── .env.example
│   └── package.json
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── constants/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── utils/
│   ├── tests/
│   ├── .env.example
│   └── package.json
│
├── docs/
│   └── screenshots/
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Samrudhii2005/CareerTrack.git
cd CareerTrack
```

### 2. Configure the Backend

```bash
cd server
npm install
```

Create a `.env` file using `.env.example` as a reference.

Configure the following environment variables:

```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
MONGO_URI=your_mongodb_connection_string
MONGO_URI_TEST=your_test_database_connection_string
```

Use your own MongoDB connection strings. Do not upload your `.env` file to GitHub.

### 3. Start the Backend

```bash
npm run dev
```

The backend runs at:

```text
http://localhost:5000
```

### 4. Configure the Frontend

Open a second terminal:

```bash
cd client
npm install
```

Create a `.env` file using `.env.example` as a reference.

Configure:

```env
VITE_API_URL=http://localhost:5000/api
```

### 5. Start the Frontend

```bash
npm run dev
```

Open the local URL displayed by Vite, usually:

```text
http://localhost:5173
```

## Testing

Backend automated tests use Jest and Supertest.

Run the tests from the server directory:

```bash
cd server
npm test
```

**Latest recorded test result:** 21 tests passed.

The frontend was also manually tested for application creation, editing, deletion, searching, filtering, persistence, error handling, and responsive layouts.

## Screenshots

### Dashboard

![Dashboard](docs/screenshots/dashboard.png)

### Applications List

![Applications List](docs/screenshots/application-list.png)

### Add Application

![Add Application](docs/screenshots/add-application.png)

### Application Details

![Application Details](docs/screenshots/application-details.png)

### Filtered Applications

![Filtered Applications](docs/screenshots/application-status.png)

### Mobile View

![Mobile View]<img width="755" height="528" alt="mobile-view" src="https://github.com/user-attachments/assets/0e4d150a-2e2b-4ead-a457-31aa3c51dc6d" />


## AI Development Tool Usage – CodeZero

CodeZero, a VS Code AI development extension, was used during the development of CareerTrack to understand backend validation, improve frontend accessibility, review API edge cases, and identify gaps in automated testing.

### Activity 1 – Backend Validation Review

- **Prompt/task given:** Asked CodeZero to explain `server/src/middleware/validateApplication.js` and `server/src/models/Application.js` line by line.
- **How CodeZero helped:** Explained validation rules, the validation process, and why validation is performed in both middleware and the Mongoose model.
- **Independent verification:** Sent a POST request without `jobUrl` using Postman.
- **Outcome:** The API returned HTTP 400 with the expected validation error: `Job posting URL is required`.

### Activity 2 – Confirmation Dialog Accessibility

- **Prompt/task given:** Asked CodeZero to review `client/src/components/ConfirmDialog.jsx` and implement Escape-key closing and automatic focus on the Cancel button.
- **How CodeZero helped:** Added React `useEffect` and `useRef` hooks, an Escape-key event listener, cleanup logic, and focus management.
- **Independent verification:** Opened the confirmation dialog, checked that Cancel received focus, and tested closing the dialog using Escape.
- **Outcome:** Both keyboard accessibility checks worked successfully. No additional libraries were used.

### Activity 3 – Application API Edge-Case Review

- **Prompt/task given:** Asked CodeZero to review `getApplications` in `server/src/controllers/applicationController.js` for array and non-string query values, large limits, regex special characters, and missing database indexes.
- **How CodeZero helped:** Identified potential performance concerns with invalid limits and database sorting/searching. It also explained the existing regex escaping and 100-record limit.
- **Independent verification:** Reviewed the suggestions against the controller code. The suggested changes were not applied.
- **Outcome:** Identified possible improvements while keeping the existing API response structure unchanged.

### Activity 4 – Backend Test Coverage Review

- **Prompt/task given:** Asked CodeZero to review `server/tests/applications.test.js` and identify a meaningful missing test.
- **How CodeZero helped:** Identified missing tests for the `limit` query parameter and suggested Jest and Supertest test cases for normal, large, zero, and invalid limits.
- **Independent verification:** Reviewed the suggested test cases against the existing controller behaviour. The tests were not added or executed.
- **Outcome:** Identified a gap in automated test coverage and received suggested test cases without changing existing files.

### Activity 5 – Application Date Validation Test Review

- **Prompt/task given:** Asked CodeZero to identify a missing application validation or error-handling test in `server/tests/applications.test.js`.
- **How CodeZero helped:** Identified the absence of a test for an invalid `applicationDate` format and suggested a Jest and Supertest test.
- **Independent verification:** Compared the suggested test with the existing validation middleware. The test was not added or executed.
- **Outcome:** Identified an additional test case to verify that invalid application dates return HTTP 400 with a structured validation error.

## Known Limitations

- Authentication and user-specific accounts are not implemented.
- Frontend automated tests are not currently included.
- Application records are managed in a shared database rather than separated by user.
- Pagination is not implemented in the frontend.

## Future Improvements

- User authentication and authorization.
- Pagination for large application lists.
- Automated frontend testing.
- Email reminders for interview dates.
- Deployment to cloud hosting.

## Author

**Samrudhi Ghanate**

GitHub: [Samrudhii2005](https://github.com/Samrudhii2005)

Project Repository: [CareerTrack](https://github.com/Samrudhii2005/CareerTrack)
