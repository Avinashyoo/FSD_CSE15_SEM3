# Experiment 7: Create MongoDB Database `studentDB` and Collection `students`

## Aim
To create a MongoDB database named `studentDB` and a collection named `students` using the MongoDB Node.js driver.

## Requirements
- Node.js
- MongoDB Server
- VS Code
- MongoDB Node.js Driver

## Installation

Install MongoDB driver using:

```bash
npm install mongodb
```

**Note:** Make sure MongoDB is running locally before executing the program.

## Program

```javascript
const { MongoClient } = require("mongodb");

async function main() {
    const client = new MongoClient("mongodb://127.0.0.1:27017");

    try {
        await client.connect();
        const db = client.db("studentDB");

        // Create collection only if it does not already exist.
        const existing = await db.listCollections({ name: "students" }).toArray();

        if (existing.length === 0) {
            await db.createCollection("students");
            console.log("Collection 'students' created.");
        } else {
            console.log("Collection 'students' already exists.");
        }

        console.log("Database: studentDB");
        console.log("Collections:", await db.listCollections().toArray());

    } catch (error) {
        console.error("MongoDB error:", error.message);
    } finally {
        await client.close();
    }
}

main();
```

## Explanation

1. `MongoClient`: Connects the Node.js application to MongoDB.
2. `client.connect()`: Establishes a connection with the MongoDB server.
3. `client.db("studentDB")`: Accesses the database named `studentDB`.
4. `listCollections()`: Checks the existing collections.
5. `createCollection("students")`: Creates a collection named `students`.
6. `try-catch`: Handles errors during execution.
7. `finally`: Closes the database connection.
8. `main()`: Executes the asynchronous function.

## Execution

Run the program using:

```bash
node server.js
```

## Expected Output

```text
Collection 'students' created.
Database: studentDB
Collections: [
  {
    name: 'students',
    type: 'collection'
  }
]
```

If the collection already exists:

```text
Collection 'students' already exists.
Database: studentDB
```

## Result

Successfully connected Node.js with MongoDB and created a database named `studentDB` containing a collection named `students`.