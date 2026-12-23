# Jobby App 💼

A responsive job search application that helps users discover job opportunities, explore job details, and find roles based on their preferred employment type and salary range.

---

## 📑 Table of Contents

- [1. Project Overview](#1-project-overview)
- [2. Live Demo](#2-live-demo)
- [3. Key Features](#3-key-features)
- [4. Technology Stack](#4-technology-stack)
- [5. System Architecture](#5-system-architecture)
- [6. Installation and Setup](#7-installation-and-setup)
- [7. API Integration](#8-api-integration)

---

## 1. Project Overview

Jobby App is a job discovery platform designed to simplify the job-searching experience.

Users can explore available job opportunities, search for specific roles, filter jobs based on employment types, and narrow down results using salary preferences.

The application integrates with external APIs to retrieve job listings and profile information, providing a dynamic job discovery experience.

## 2. Live Demo

Explore the deployed application:

**[🚀 Visit Jobby App](https://easysearchjob.netlify.app/)**

### Screenshots

**Home Page**

![Home Page](screenshots/home.png)

**Job Search**

![Job Search](screenshots/job-search.png)

**Job Details**

![Job Details](screenshots/job-details.png)

**Similar Jobs**

![Similar Jobs](screenshots/similar-jobs.png)

## 3. Key Features

- **Job Discovery:** Browse available job opportunities.
- **Job Search:** Search for jobs using keywords.
- **Employment Type Filters:** Filter opportunities by:
  - Full Time
  - Part Time
  - Freelance
  - Internship
- **Salary Filters:** Filter jobs based on minimum salary packages.
- **Job Details:** Explore detailed information about individual job opportunities.
- **Profile Information:** Display user profile details.
- **Loading States:** Provide visual feedback while retrieving information.
- **Error Handling:** Display appropriate error and empty-result states.
- **Responsive Interface:** Access the application across different screen sizes.

## 4. Technology Stack

### Frontend

![React](https://img.shields.io/badge/React-18.2.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

### Libraries and Tools

![React Router](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)
![React Icons](https://img.shields.io/badge/React_Icons-E91E63?style=for-the-badge)
![React Loader Spinner](https://img.shields.io/badge/React_Loader_Spinner-000000?style=for-the-badge)
![js-cookie](https://img.shields.io/badge/js--cookie-323330?style=for-the-badge)

### Build and Deployment

![Create React App](https://img.shields.io/badge/Create_React_App-09D3AC?style=for-the-badge&logo=create-react-app&logoColor=white)
![Netlify](https://img.shields.io/badge/Netlify-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)
![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)

## 5. System Architecture

The application follows a component-based React architecture. It communicates with external APIs to retrieve job listings and profile information.

```mermaid
flowchart LR
    A[User] --> B[React Application]
    B --> C[React Router]
    C --> D[Home Page]
    C --> E[Jobs Page]
    C --> F[Job Details Page]

    E --> G[Search and Filters]
    G --> H[External Job API]
    H --> E

    E --> I[Profile API]
    I --> E

    F --> J[Job Details API]
    J --> F

    B --> K[Netlify Deployment]
```

## 6. Installation and Setup

### Prerequisites

- Node.js
- npm
- Git

### Clone the Repository

```bash
git clone https://github.com/Thivyan12/jobby_app.git
```

### Navigate to the Application

```bash
cd jobby_app/my-app
```

### Install Dependencies

```bash
npm install
```

### Start the Development Server

```bash
npm start
```

The application will be available at:

```text
http://localhost:3000
```

### Create a Production Build

```bash
npm run build
```

## 7. API Integration

The application integrates with external APIs to retrieve dynamic information.

| API | Purpose |
|---|---|
| Profile API | Retrieves user profile information |
| Jobs API | Fetches job listings based on search and filter criteria |
| Job Details API | Retrieves individual job information |
| Login API | Authentication implementation is present in the project source |

The application uses JavaScript's Fetch API to communicate with these services.

<p align="center">
  Developed by <a href="https://github.com/Thivyan12">Thivyan12</a>
</p>
