Task Management System

1. Overview

This project is a Task Management System developed as part of the Oritso Entry-Level IT Assignment.
The application allows users to create, read, update, delete, and search tasks through a web-based interface.

The system follows a Single Page Application (SPA) architecture with a React frontend and a Django REST API backend.

2. Objective

The objective of this assignment is to demonstrate:

Understanding of MVC / API-based architecture

Backend development using Python & Django

Frontend development using React JS

Database design using MySQL

CRUD and Search functionality

Clean project structure and documentation

3. Technologies Used
Backend

Python 3.x

Django

Django REST Framework

MySQL

Frontend

React JS

Axios (HTTP Client)

React Router

Custom CSS (Responsive Design)

Tools

Git & GitHub

VS Code

MySQL Workbench / CLI

4. Application Architecture
4.1 Architecture Type

SPA (Single Page Application)

React handles UI & routing

Django serves REST APIs

4.2 Flow
React UI → Axios → Django REST API → MySQL Database

5. Database Design
5.1 Approach

Code First Approach

Database schema is generated using Django Models

5.2 Entity: Task
| Field Name  | Type     | Description                       |
| ----------- | -------- | --------------------------------- |
| id          | Integer  | Primary Key                       |
| title       | Varchar  | Task Title                        |
| description | Text     | Task Description                  |
| due_date    | Date     | Task Due Date                     |
| status      | Varchar  | Pending / In Progress / Completed |
| remarks     | Text     | Additional remarks                |
| created_on  | DateTime | Auto timestamp                    |
| updated_on  | DateTime | Auto timestamp                    |
| created_by  | Varchar  | Creator name                      |
| updated_by  | Varchar  | Last updater                      |

6. Features Implemented

✔ Create Task
✔ View All Tasks
✔ Update Task
✔ Delete Task
✔ Search Task by Title
✔ Responsive UI
✔ REST API based communication

7. Backend Structure
backend/
├── manage.py
├── config/
│   ├── settings.py
│   ├── urls.py
│   └── wsgi.py
└── tasks/
    ├── models.py
    ├── serializers.py
    ├── views.py
    └── urls.py

8. Frontend Structure
frontend/
└── src/
    ├── api/
    │   └── axios.js
    ├── components/
    │   ├── TaskForm.jsx
    │   ├── TaskList.jsx
    │   └── TaskItem.jsx
    ├── pages/
    │   ├── Home.jsx
    │   └── CreateTask.jsx
    ├── App.js
    └── index.js
9. API Endpoints
    | Method | Endpoint                   | Description     |
| ------ | -------------------------- | --------------- |
| GET    | `/api/tasks/`              | Get all tasks   |
| POST   | `/api/tasks/`              | Create new task |
| GET    | `/api/tasks/{id}/`         | Get task by ID  |
| PUT    | `/api/tasks/{id}/`         | Update task     |
| DELETE | `/api/tasks/{id}/`         | Delete task     |
| GET    | `/api/tasks/?search=title` | Search tasks    |

10. Installation & Setup
10.1 Backend Setup
    cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt

Create database in MySQL:
CREATE DATABASE task_management;

Run migrations:
python manage.py makemigrations
python manage.py migrate
python manage.py runserver

Backend runs on:
http://127.0.0.1:8000

10.2 Frontend Setup
cd frontend
npm install
npm start

Frontend runs on:
http://localhost:3000

11. CORS Configuration

Since frontend and backend run on different ports, CORS is enabled in Django:
CORS_ALLOW_ALL_ORIGINS = True
CSRF_TRUSTED_ORIGINS = ['http://localhost:3000']

12. Conclusion

This project successfully demonstrates a full-stack web application using Django + React.
It follows industry best practices, clean code structure, and fulfills all objectives of the Oritso assignment.

## Screenshot

<img width="1904" height="656" alt="image" src="https://github.com/user-attachments/assets/ee431359-b4d0-4522-a634-089b65451399" />

<img width="1867" height="883" alt="image" src="https://github.com/user-attachments/assets/f2a84e74-c08d-4068-bb9b-8e2a4f24a2a0" />



Author

Avinash Kumar
B.Tech | Full Stack MERN & Python Developer
