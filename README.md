# Simple Task Management System

A full-stack application with React frontend and Spring Boot microservices backend for managing tasks and employees.

## Features

- **Frontend (React)**:
    - User authentication (JWT)
    - Task management (CRUD operations)
    - Employee listing (dropdown for task assignment)
    - Protected routes

- **Backend (Spring Boot Microservices)**:
    - Auth Service: JWT authentication
    - Employee Service: Employee management
    - Task Service: Task management with employee validation
    - JWT security for all endpoints

## Prerequisites

- Java 17+
- Node.js 16+
- PostgreSQL
- Maven
- IntelliJ IDEA (recommended)

## Setup Instructions

### Database Setup

1. Install PostgreSQL
2. Run the `init.sql` script to create databases and tables
3. Update database credentials in each service's `application.yml`

### Backend Services

1. Clone the repository
2. Open each service (auth, employee, task) in IntelliJ as separate projects
3. Build each service with Maven
4. Run services in this order:
    - Auth Service (port 8081)
    - Employee Service (port 8082)
    - Task Service (port 8083)

### Frontend Setup

1. Navigate to the `frontend` directory
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
    ```bash
    npm start
    ```

## 📔 Version

0.1.0

## 📃 License

This project is licensed under the **MIT License** – see the [LICENSE](LICENSE.txt) file for details.

## 🙏 Acknowledgments

- Thanks to open-source contributors and online communities for libraries, icons, and resources.
- Inspired by the love for cooking and the desire to share amazing recipes with others.
