# Quote Management API

## Overview

This project is a Backend Internship Assignment built using Node.js, TypeScript, Express.js, Prisma ORM, and SQLite.

The application manages quote requests, integrates with a mocked FastAPI analysis service, stores analysis results, and provides REST APIs for creating, retrieving, updating, and analyzing quotes.

---

## Tech Stack

- Node.js
- TypeScript
- Express.js
- Prisma ORM
- SQLite
- Thunder Client (API Testing)

---

## Features

- Create a new quote
- Retrieve all quotes
- Retrieve a quote with its analysis
- Analyze a quote using a mocked FastAPI service
- Update quote status
- Input validation
- Error handling
- Prisma ORM with relational database

---

## Project Structure

```
src/
├── controllers/
├── routes/
├── services/
├── app.ts
├── server.ts
├── prisma.ts

prisma/
├── schema.prisma
├── migrations/
```

---

## Installation

Clone the repository:

```bash
git clone <your-github-repository-url>
```

Go to the project directory:

```bash
cd quote-management-api
```

Install dependencies:

```bash
npm install
```

Configure the environment:

Create a `.env` file:

```
DATABASE_URL="file:./dev.db"
```

Run Prisma migrations:

```bash
npx prisma migrate dev
```

Generate Prisma Client:

```bash
npx prisma generate
```

Start the server:

```bash
npm run dev
```

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /quotes | Create a new quote |
| GET | /quotes | Get all quotes |
| GET | /quotes/:id | Get quote details with analysis |
| POST | /quotes/:id/analyze | Analyze a quote |
| PATCH | /quotes/:id/status | Update quote status |

---

## Validation

- Customer is required
- Project is required
- Estimated value cannot be negative
- Status must be one of:
  - New
  - In Review
  - Needs Info
  - Completed

---

## Mock FastAPI Response

The FastAPI service is mocked and returns:

```json
{
  "risk": "Medium",
  "missing_items": [
    "Structural drawings",
    "Load requirements"
  ],
  "confidence": 91
}
```

---

## API Testing

The APIs were tested using Thunder Client in Visual Studio Code.

---

## Author

Aman Jha
