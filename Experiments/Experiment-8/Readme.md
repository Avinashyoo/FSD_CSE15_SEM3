 # Experiment 8: MongoDB CRUD Operations

## Aim
To perform CRUD operations (Create, Read, Update, Delete) on student records using MongoDB and Node.js.

## Requirements
- Node.js
- MongoDB Server
- VS Code
- MongoDB Node.js Driver

## Installation

Install MongoDB driver:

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
        const students = db.collection("students");

        // Insert 5 student records
        await students.insertMany([
            { rollno: 1, name: "Rahul", age: 21, branch: "CSE" },
            { rollno: 2, name: "Aman", age: 19, branch: "CSE" },
            { rollno: 3, name: "Rohit", age: 22, branch: "IT" },
            { rollno: 4, name: "Priya", age: 20, branch: "ECE" },
            { rollno: 5, name: "Neha", age: 23, branch: "CSE" }
        ]);

        console.log("Inserted 5 student records.");

        // Find students older than 20
        console.log("Students older than 20:");
        console.log(await students.find({ age: { $gt: 20 } }).toArray());

        // Update Rahul's age
        await students.updateOne(
            { rollno: 1 },
            { $set: { age: 24 } }
        );

        console.log("Updated Rahul's age using $set.");

        // Delete student with rollno 2
        await students.deleteOne({ rollno: 2 });

        console.log("Deleted student with rollno 2.");

        // Display final records
        console.log("Final records:");
        console.log(await students.find().toArray());

    } catch (error) {
        console.error("MongoDB error:", error.message);
    } finally {
        await client.close();
    }
}

main();
```

## Explanation

1. `MongoClient`: Connects Node.js to MongoDB.
2. `insertMany()`: Inserts five student records into the collection.
3. `find()`: Retrieves student records.
4. `$gt`: Checks whether the age is greater than 20.
5. `toArray()`: Converts query results into an array.
6. `updateOne()`: Updates a particular student record.
7. `$set`: Changes the value of a specified field.
8. `deleteOne()`: Deletes one matching student record.
9. `try-catch`: Handles database errors.
10. `client.close()`: Closes the MongoDB connection.

## Execution

Run the program:

```bash
node server.js
```

## Expected Output

**1. Insert Records**
```text
Inserted 5 student records.
```

**2. Find Students Older Than 20**

Displays:
- Rahul (21)
- Rohit (22)
- Neha (23)

**3. Update Record**
```text
Updated Rahul's age using $set.
```

Rahul's age changes from 21 to 24.

**4. Delete Record**
```text
Deleted student with rollno 2.
```

Aman's record is deleted.

**5. Final Records**

Four student records remain:

| Roll No. | Name | Age | Branch |
|---|---|---:|---|
| 1 | Rahul | 24 | CSE |
| 3 | Rohit | 22 | IT |
| 4 | Priya | 20 | ECE |
| 5 | Neha | 23 | CSE |

## Result


Successfully performed MongoDB CRUD operations, including inserting, retrieving, updating, and deleting student records using Node.js.