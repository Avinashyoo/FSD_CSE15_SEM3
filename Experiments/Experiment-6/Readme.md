# Experiment 6: Express Routes Serve HTML Files Using fs Module

## Aim
To create an Express.js application that serves different HTML pages using routes and the Node.js `fs` (File System) module.

## Requirements
- Node.js
- Express.js
- VS Code

## Installation
Install Express using:

```bash
npm install express
```

## Program

```javascript
const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();

const pages = {
    "home.html": "<!DOCTYPE html><html><head><title>Home</title></head><body><h1>Welcome to Home Page</h1></body></html>",
    "about.html": "<!DOCTYPE html><html><head><title>About</title></head><body><h1>About Us</h1><p>This is the About Page.</p></body></html>",
    "contact.html": "<!DOCTYPE html><html><head><title>Contact</title></head><body><h1>Contact Us</h1><p>Email: student@example.com</p></body></html>"
};

for (const [file, html] of Object.entries(pages)) {
    if (!fs.existsSync(path.join(__dirname, file))) {
        fs.writeFileSync(path.join(__dirname, file), html, "utf8");
    }
}

function servePage(fileName, res) {
    fs.readFile(path.join(__dirname, fileName), "utf8", (err, data) => {
        if (err) return res.status(500).send("Error loading page");
        res.type("html").send(data);
    });
}

app.get("/", (req, res) => servePage("home.html", res));
app.get("/about", (req, res) => servePage("about.html", res));
app.get("/contact", (req, res) => servePage("contact.html", res));

app.listen(3000, () => console.log("Server running at http://localhost:3000"));
```

## Explanation

1. `express`: Used to create the web server and define routes.
2. `fs`: Used to create and read HTML files.
3. `path`: Used to create file paths.
4. `pages`: Stores HTML content for different pages.
5. `fs.existsSync()`: Checks whether an HTML file exists.
6. `fs.writeFileSync()`: Creates HTML files if they do not exist.
7. `fs.readFile()`: Reads HTML files asynchronously.
8. `app.get()`: Defines routes for different pages.
9. `res.send()`: Sends HTML content to the browser.
10. `app.listen()`: Starts the server on port 3000.

## Execution

Run the program:

```bash
node server.js
```

Open the following URLs in your browser:

| Route | Output |
|---|---|
| http://localhost:3000/ | Home Page |
| http://localhost:3000/about | About Page |
| http://localhost:3000/contact | Contact Page |

## Expected Output

**Home Page:**
Welcome to Home Page

**About Page:**
About Us  
This is the About Page.

**Contact Page:**
Contact Us  
Email: student@example.com

## Result

Successfully created an Express.js application that serves multiple HTML pages using routes and the Node.js File System (`fs`) module.