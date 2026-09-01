// const fs = require("fs");

// //Create
// fs.writeFileSync("data.txt", "Hello students");

// //Read
// console.log(fs.readFileSync("data.txt")), utf8;

// //Update
// fs.appendFileSync("data.txt", "Hello students, welcome to nodejs");

// //Read Updated Data
// console.log(fs.readFileSync("data.txt", "utf8"));

// //Delete
// fs.unlinkSync("data.txt");

// console.log("File deleted successfully");

const http = require("http");

const server = http.createServer((req, res) => {
    console.log(req.method);
    res.end("request recieved");
    
    
});

server.listen(3000);

     //http://localhost:3000

//http://localhost:3000