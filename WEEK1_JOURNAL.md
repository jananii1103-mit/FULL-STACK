# Full Stack Development – Learning Journal

**Academic Year:** 2026–2027  
**Week:** 01  
**Date:** 13 December 2026  
**Topic:** Installation and Setup of Full Stack Development Tools

## Objective

To install and explore essential Full Stack Development tools and understand how frontend, backend, and database technologies work together.

## 1. Node.js and npm

### Overview

Node.js is a JavaScript runtime used for server-side development. npm (Node Package Manager) is used to install and manage project dependencies.

### Commands Used

```bash
node -v
npm -v
```

### Observation

Node.js and npm were installed successfully, and their versions were verified.

### Learning Outcome

Understood the role of Node.js and npm in JavaScript development and package management.

---

## 2. React.js

### Overview

React.js is a JavaScript library used to build interactive user interfaces using reusable components. Vite was used to create the application.

### Commands Used

```bash
npm create vite@latest my-react-app
cd my-react-app
npm install
npm run dev
```

### Observation

A React application was created successfully, and the development server was started.

### Learning Outcome

Explored the React project structure and learned to create and run a frontend application.

---

## 3. Angular

### Overview

Angular is a TypeScript-based frontend framework used to build structured and scalable web applications. Angular CLI simplifies project creation and execution.

### Commands Used

```bash
npm install -g @angular/cli
ng version
ng new my-angular-app
cd my-angular-app
ng serve
```

### Observation

Angular CLI was installed, and a new application was created and served locally.

### Learning Outcome

Learned basic Angular CLI commands and the process of setting up an Angular application.

---

## 4. Express.js

### Overview

Express.js is a Node.js web framework used for backend development. It handles HTTP requests, responses, and API routing.

### Commands Used

```bash
mkdir express-demo
cd express-demo
npm init -y
npm install express
node index.js
```

### Observation

A basic Express.js server was created and executed successfully.

### Learning Outcome

Understood how Express.js is used to create backend servers and handle client requests.

---

## 5. MongoDB

### Overview

MongoDB is a NoSQL database that stores data in flexible, document-oriented structures. It is used to store and retrieve application information.

### Commands Used

```bash
mongod --version
mongosh --version
mongosh
```

### Observation

MongoDB server and shell versions were verified, and the MongoDB shell was opened.

### Learning Outcome

Understood the basic purpose of MongoDB and its role in application data management.

---

## 6. Frontend, Backend and Database Connectivity

### Overview

A full stack application consists of three main layers:

| Component | Technology | Purpose |
|---|---|---|
| Frontend | React.js / Angular | Handles the user interface and user interactions. |
| Backend | Node.js + Express.js | Processes requests, handles application logic, and provides APIs. |
| Database | MongoDB | Stores, retrieves, and manages application data. |

### Working Process

| Step | Process |
|---|---|
| 1 | User interacts with the frontend. |
| 2 | Frontend sends an HTTP request to the backend through an API. |
| 3 | Express.js receives and processes the request. |
| 4 | Backend communicates with MongoDB to store or retrieve data. |
| 5 | Backend sends a response to the frontend. |
| 6 | Frontend displays the result to the user. |

### Database Connectivity

The backend connects to MongoDB using a connection URL and a library such as Mongoose.

| CRUD Operation | Purpose |
|---|---|
| Create | Insert new records. |
| Read | Retrieve existing records. |
| Update | Modify existing records. |
| Delete | Remove records. |

**Purpose:** To store, retrieve, update, and manage application data.

### Learning Outcome

Understood frontend–backend communication through APIs and database connectivity for performing data operations.

---

## Overall Learning Outcome

| Technology / Area | Learning Achieved |
|---|---|
| Node.js | Installed and verified Node.js and npm. |
| React.js | Created and executed a React application using Vite. |
| Angular | Explored Angular CLI and application setup. |
| Express.js | Created and executed a basic backend server. |
| MongoDB | Explored database installation and shell commands. |
| Full Stack Integration | Understood frontend–backend communication, APIs, and database connectivity. |

The session focused on installation, project creation, version verification, and running basic development servers. Full frontend-to-backend integration and actual database operations were not implemented.

## Conclusion

The session established the basic development environment required for Full Stack Web Development. It provided an understanding of the individual technologies and how frontend, backend, and database components work together to form a complete web application.
