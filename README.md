# MongoDB Basic Assignment — Company Employees

This repository contains the MongoDB shell commands for the company employees assignment, the Task 7 MCQ answers, and screenshots of the supplied execution results.

## Files

- `mongodb-basic-assignment.js` — Tasks 1–6: database and collection setup, seed data, CRUD, queries, updates, indexes, and aggregations.
- `answers.md` — Task 7 MCQ answer key.
- `screenshots/` — seven supplied screenshots covering the assignment tasks.

## Run the assignment

Requirements: a local MongoDB server and `mongosh`.

The script resets the `company` database to ensure a fresh dataset. Do not run it if that database contains data you need.

Open a terminal and connect:

```bash
mongosh
```

In the `mongosh` prompt, verify the connection and database list:

```javascript
show dbs
```

Then run the script from a terminal in this repository:

```bash
mongosh < mongodb-basic-assignment.js
```

The script prints verification results as it completes Tasks 1–6. After seeding, the company database contains five employee documents. After Task 4, the temporary employee is deleted and the original five remain.

## Screenshot evidence

Screenshots are in `screenshots/`: database setup and seed data, query results, updates, temporary deletion, index verification, and aggregation results.
