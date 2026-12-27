# Database Layer with Migrations

## Project Overview
This project uses Node.js, Express.js, SQLite and Knex.js to create an API backed by a real database.

The database schema is managed using migration files, and sample student records are inserted using a seed script.

## Technologies Used
- Node.js
- Express.js
- SQLite
- Knex.js
- Zod
- Thunder Client

## Installation

Install the required packages:

```bash
npm install
```

## Database Setup

Run migrations to create the database tables:

```bash
npx knex migrate:latest
```

Insert sample student records:

```bash
npx knex seed:run
```

## API Endpoints

| Method | Endpoint | Description |
| GET | /students | Get all students |
| POST | /students | Add a new student |
| GET | /courses | Get courses |
| POST | /users | Validate and create a user response |

## Sample Student Data

- Arun
- Priya
- Kumar

## Database Features

- SQLite database integration.
- Migration files for table creation.
- Seed script for sample data.
- Parameterised database queries using Knex.
- Input validation using Zod.

## Rebuild Database from Scratch

Run:

```bash
npx knex migrate:rollback
npx knex migrate:latest
npx knex seed:run
```

## Conclusion

Successfully developed an Express API connected to an SQLite database. Database tables can be created through migrations, and sample data can be inserted through seed scripts.

Author
[jayashri]