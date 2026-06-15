# Job Portal Full Stack

A Full Stack Job Portal Application built using React.js, Spring Boot, Hibernate, MySQL, and JWT Authentication. This platform allows users to register, log in, view available jobs, search for jobs, and manage job postings.

## Features

* User Registration and Login
* JWT Authentication
* Add New Job
* View Available Jobs
* Search Jobs by Title, Company, or Location
* Delete Job Postings
* Responsive User Interface
* RESTful APIs with Spring Boot

## Tech Stack

### Frontend

* React.js
* HTML5
* CSS3
* JavaScript

### Backend

* Spring Boot
* Spring Data JPA
* Hibernate
* REST API

### Database

* MySQL

### Security

* JWT Authentication

## Project Structure

Job-Portal-FullStack

├── jobportal/ (Spring Boot Backend)

├── public/

├── src/ (React Frontend)

├── package.json

├── package-lock.json

├── README.md

└── .gitignore

## Installation

### Clone Repository

git clone https://github.com/KetakiRaut-Dev/Job-Portal-FullStack.git

### Frontend Setup

npm install

npm start

### Backend Setup

Open the `jobportal` folder in your IDE.

Configure MySQL database in `application.properties`.

Run the Spring Boot application.

## API Endpoints

### User APIs

* POST /api/users/register
* POST /api/users/login

### Job APIs

* GET /api/jobs
* POST /api/jobs
* DELETE /api/jobs/{id}

## Future Enhancements

* Edit Job Feature
* Apply Job Functionality
* Admin Dashboard
* Email Notifications
* Resume Upload
* Job Application Tracking

## Author

**Ketaki Raut** | Java Full Stack Developer

GitHub: https://github.com/KetakiRaut-Dev

