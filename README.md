# Frontend Developer Intern Assignment: Scalable Web App with Authentication & Dashboard

**Author:** Purnima Baroi  
**Role:** Frontend Developer Intern  

---

## Overview

This project demonstrates a **full-stack web application** built with **React.js (frontend)** and **Node.js/Express (backend)**. It showcases **user authentication**, a **dashboard with CRUD operations**, and modern **frontend features** including **drag-and-drop functionality**.  

The app is designed with scalability, security, and responsive UI in mind.  

---

## Tech Stack

**Frontend:**  
- React.js  
- TailwindCSS for responsive design  
- react-beautiful-dnd for drag-and-drop functionality  

**Backend:**  
- Node.js + Express.js  
- MongoDB for database  
- JWT-based authentication  
- bcrypt for password hashing  

**Tools:**  
- Postman (for API testing)  
- GitHub (for code repository)  

---

## Features

### 1. Authentication
- User **registration** and **login** with JWT token  
- Passwords hashed using **bcrypt**  
- **Protected routes**: dashboard access only for authenticated users  

### 2. Dashboard
- Fetch and display **user profile**  
- CRUD operations on **tasks/posts/notes**  
- **Search and filter** functionality  
- **Drag-and-drop** to reorder tasks/entities  
- Logout functionality  

### 3. Security & Validation
- Client-side and server-side **form validation**  
- JWT middleware for token verification  
- Structured **error handling**  

### 4. Scalability
- Modular code structure for easy maintenance  
- Ready for integration with larger backend systems  
- Backend APIs designed to support multiple entities  

---

## Installation & Running Locally

### Backend

```bash
cd server
npm install
npm run dev
```
Server runs at: [http://localhost:5050](http://localhost:5050)

**API endpoints example:** [http://localhost:5050/api/users](http://localhost:5050/api/users)

### Frontend

```bash
cd client
npm install
npm run dev
```
Frontend runs at: [http://localhost:5173](http://localhost:5173)

## API Endpoints
### User Authentication
- **POST /api/auth/register** – register new user
- **POST /api/auth/login** – login and receive JWT token

### Profile
- **GET /api/users/me** – fetch current user profile
description of the endpoint.
- **PUT /api/users/me** – update profile
description of the endpoint.

### Entity CRUD (Tasks/Notes/Posts)
- **GET /api/entities** – fetch all entities
description of the endpoint.
- **POST /api/entities** – create new entity
description of the endpoint.
- **PUT /api/entities/:id** – update existing entity
description of the endpoint.
- **DELETE /api/entities/:id** – delete existing entity
description of the endpoint.
(Note: Postman collection attached for reference)

# Drag-and-Drop Feature 
Implemented using `react-beautiful-dnd`:
- Reorder tasks in the dashboard using drag-and-drop.
- Updates reflected in backend database on drop.

# Notes on Scalability 
- Frontend and backend are loosely coupled, allowing independent scaling.
- Backend follows MVC pattern for easier maintenance.
- JWT authentication and modular routes enable secure scaling for more entities and users.
- Frontend components are reusable and responsive.