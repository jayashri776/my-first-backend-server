# My First Backend Server

## Project Description
A Node.js and Express backend API with SQLite database integration, user authentication, and task management.

## Technologies Used
- Node.js
- Express.js
- SQLite
- Knex.js
- Zod
- bcryptjs
- JSON Web Token (JWT)
- Jest
- Supertest

## Features
- User registration
- Password hashing using bcrypt
- User login with JWT authentication
- Protected API routes
- Create, read, update and delete tasks
- User-specific task access
- Request validation and error handling
- Automated API tests

## Installation

1. Clone the repository:
   `git clone https://github.com/jayashri776/my-first-backend-server.git`

2. Open the project folder:
   `cd my-first-backend-server`

3. Install dependencies:
   `npm install`

4. Create a `.env` file in the project root and add:
   `JWT_SECRET=your_strong_secret_key`

5. Run database migrations:
   `npx knex migrate:latest`

6. Start the server:
   `node server.js`

The server runs on port 3000.

## Run Tests

Run automated tests using:

`npm test`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | Home message |
| GET | /about | Project information |
| POST | /register | Register a user |
| POST | /login | Login |
| GET | /tasks | View your tasks |
| POST | /tasks | Create a task |
| PUT | /tasks/:id | Update a task |
| DELETE | /tasks/:id | Delete a task |
| GET | /students | View students |
| POST | /students | Add a student |
| GET | /courses | View courses |

## Security
- Passwords are stored as bcrypt hashes.
- JWT authentication protects task routes.
- Users can access only their own tasks.
- Environment secrets are stored in `.env` and should not be committed.

## Testing
Automated tests are written using Jest and Supertest.

Author
[jayashri]