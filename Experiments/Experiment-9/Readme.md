# Experiment 9: REST API Using Express.js and MongoDB

## Aim
To develop a REST API using Express.js and MongoDB to perform CRUD operations on student records.

## Requirements
- Node.js
- Express.js
- MongoDB Server
- VS Code
- MongoDB Node.js Driver

## Installation

Install the required packages:

```bash
npm install express mongodb
```

**Note:** Make sure MongoDB is running locally before executing the program.

## Program

```javascript
const express = require("express");
const { MongoClient, ObjectId } = require("mongodb");

const app = express();
app.use(express.json());

const client = new MongoClient("mongodb://127.0.0.1:27017");
let students;

app.post("/students", async (req, res) => {
    try {
        const result = await students.insertOne(req.body);
        res.status(201).json({ message: "Student added", id: result.insertedId });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get("/students", async (req, res) => {
    try {
        res.json(await students.find().toArray());
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.put("/students/:id", async (req, res) => {
    try {
        if (!ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: "Invalid student ID" });
        }

        const result = await students.updateOne(
            { _id: new ObjectId(req.params.id) },
            { $set: req.body }
        );

        if (!result.matchedCount) {
            return res.status(404).json({ message: "Student not found" });
        }

        res.json({ message: "Student updated" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.delete("/students/:id", async (req, res) => {
    try {
        if (!ObjectId.isValid(req.params.id)) {
            return res.status(400).json({ message: "Invalid student ID" });
        }

        const result = await students.deleteOne({
            _id: new ObjectId(req.params.id)
        });

        if (!result.deletedCount) {
            return res.status(404).json({ message: "Student not found" });
        }

        res.json({ message: "Student deleted" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

async function start() {
    try {
        await client.connect();
        students = client.db("studentDB").collection("students");

        app.listen(3000, () =>
            console.log("REST API running at http://localhost:3000")
        );
    } catch (err) {
        console.error("MongoDB connection failed:", err.message);
    }
}

start();
```

## Explanation

1. `express()`: Creates an Express application.
2. `express.json()`: Parses incoming JSON request bodies.
3. `MongoClient`: Connects the application to MongoDB.
4. `ObjectId`: Identifies individual MongoDB documents.
5. `POST /students`: Adds a new student.
6. `GET /students`: Retrieves all student records.
7. `PUT /students/:id`: Updates an existing student.
8. `DELETE /students/:id`: Deletes a student.
9. `insertOne()`: Inserts one document.
10. `find()`: Retrieves documents from the collection.
11. `updateOne()`: Updates a matching document.
12. `deleteOne()`: Deletes a matching document.
13. `try-catch`: Handles errors.
14. `app.listen()`: Starts the server on port 3000.

## API Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | `/students` | Add a student |
| GET | `/students` | Get all students |
| PUT | `/students/:id` | Update a student |
| DELETE | `/students/:id` | Delete a student |

## Execution

Run the program:

```bash
node server.js
```

Expected terminal output:

```text
REST API running at http://localhost:3000
```

## Testing Using Postman

### 1. POST – Add Student

URL: `http://localhost:3000/students`

Body (JSON):

```json
{
    "name": "Avinash",
    "email": "avinash@example.com",
    "age": 20,
    "course": "BTech"
}
```

Expected response:

```json
{
   