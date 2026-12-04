
# Event Management System

A Full-Stack Event Management System developed as an individual Wipro .NET COE Capstone Project for XYZ Events Pvt Ltd.

## Project Overview

The Event Management System is designed to digitize event creation, participant registration, booking management, and reporting.

It provides role-based access for three types of users:
- Super Admin
- Event Organiser
- Participant

## Key Features

### Authentication & Authorization
- User registration and login
- JWT-based authentication
- Role-based access control

### Event Management
- Create, view, edit and delete events
- Publish and manage event status
- Track event capacity
- Organiser-specific event management

### Booking Management
- Browse published events
- Book event seats
- Cancel bookings
- View booking history
- Prevent duplicate bookings
- Validate event capacity

### Dashboard & Reports
- Dashboard summary
- Event statistics
- Booking information
- Role-based dashboard access

## Technology Stack

### Backend
- ASP.NET Core Web API
- C#
- Entity Framework Core
- SQL Server
- JWT Authentication

### Frontend
- React
- JavaScript
- HTML5
- CSS3
- Axios
- React Router

### Tools & DevOps
- Visual Studio Code
- Git
- GitHub
- GitHub Actions

## User Roles

| Role | Permissions |
|---|---|
| Super Admin | Manage and view all events and dashboard information |
| Event Organiser | Create and manage own events |
| Participant | Browse events, book and cancel registrations |

## Project Structure

```text
EventManagementSystem/
│
├── EventManagement.Api/
│   ├── Controllers/
│   ├── Models/
│   ├── DTOs/
│   ├── Data/
│   ├── Migrations/
│   └── Program.cs
│
├── EventManagement.Client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── services/
│   └── package.json
│
├── .github/
│   └── workflows/
│
└── README.md
```

## Prerequisites

- .NET SDK compatible with the API project
- Node.js and npm
- SQL Server
- Visual Studio Code

## How to Run Locally

### 1. Clone the Repository

```bash
git clone https://github.com/prriyanshuu-dev/EventManagementSystem.git
cd EventManagementSystem
```

### 2. Configure the Database

Update the connection string in the API configuration according to your SQL Server setup.

### 3. Run the Backend

```bash
cd EventManagement.Api
dotnet restore
dotnet ef database update
dotnet run
```

### 4. Run the Frontend

Open another terminal:

```bash
cd EventManagement.Client
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## Authentication

The application uses JWT authentication to secure protected API endpoints.

Access to features is controlled according to the user's assigned role.

## GitHub Repository

https://github.com/prriyanshuu-dev/EventManagementSystem

## Project Status

- Full-stack application developed
- Role-based authentication implemented
- Event and booking workflows implemented
- GitHub Actions build workflow configured
- Azure deployment pending

## Developed As

Wipro .NET COE Individual Capstone Project

**Project:** Event Management System
