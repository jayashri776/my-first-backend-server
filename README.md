# my-first-server
A simple JSON server built using Node.js and Express
# Task 02 – Validation and Error Handling

## Project Description
This project is a simple backend server built using Node.js and Express.js.

Task 02 adds request body validation and centralized error handling to the API.

## Technologies Used
- Node.js
- Express.js
- Zod

## Features
- Schema validation using Zod.
- Validation of name, email and age.
- Central error-handling middleware.
- Clear JSON error responses.
- No stack traces exposed in API responses.
- 404 handling for unknown routes.

## API Routes

|Method| Endpoint   |   Description              |
| GET |     /       |   Home                     |
| GET | /about      | Project information        |
| GET | /students   | Student list               |
| GET | /courses    | Course list                |
| POST|  /users     | Create user with validation|


## How to Run

1. Clone the repository.
2. Install dependencies:

   `npm install`

3. Start the server:

   `node server.js`

4. Open `http://localhost:3000` in your browser.

## Testing

Valid user data returns **201 Created**.

Invalid user data returns **400 Bad Request** with JSON validation errors.

Unknown routes return **404 Not Found**.

## Error Handling

A centralized Express error-handling middleware returns JSON error responses without exposing stack traces.

## Author
[jayashri v]