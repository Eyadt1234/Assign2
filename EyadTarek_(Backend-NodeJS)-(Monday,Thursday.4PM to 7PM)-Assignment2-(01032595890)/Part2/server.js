//Part2: Simple CRUD Operations Using HTTP

//Q1
// const http = require("node:http");
// const fs = require("fs");
// let port = 3000;
// const USERS_FILE = "./users.json";

// function listen(port) {
//     httpServer.listen(port, '127.0.0.1', 511, () => {
//         console.log(`Server is running on port ${port} .... 🌸`);
//     })
// }
// const httpServer = http.createServer((req, res) => {
//     const { url, method } = req;
//     console.log({ url, method });
//     if (url == "/user" && method == "POST") {
//         let body = "";
//         req.on("data", (chunk) => {
//             body += chunk;
//         })
//         req.on("end", () => {
//             const newUser = JSON.parse(body);
//             const data = fs.readFileSync(USERS_FILE, "utf8");
//             const users = JSON.parse(data);

//             const emailExists = users.some((u) => u.email == newUser.email);
//             if (emailExists) {
//                 res.writeHead(400, { "Content-Type": "application/json" })
//                 res.end(JSON.stringify({ message: "Email already exists." }))
//             } else {
//                 const newId = users.length > 0 ? users[users.length - 1].id + 1 : 1;
//                 users.push({ id: newId, ...newUser });
//                 fs.writeFileSync(USERS_FILE, JSON.stringify(users));

//                 res.writeHead(200, { "Content-Type": "application/json" })
//                 res.end(JSON.stringify({ message: "User added successfully." }))
//             }
//         })
//     } else {
//         res.writeHead(404, { "Content-Type": "application/json" })
//         res.end(JSON.stringify({ message: "Invalid routing" }))
//     }
// })
// listen(port);

//______________________________________________________________________________________//

//Q2:
// const http = require("node:http");
// const fs = require("fs");
// const path = require("path");

// let port = 3000;
// const USERS_FILE = path.join(__dirname, "users.json");

// function listen(port) {
//     httpServer.listen(port, '127.0.0.1', 511, () => {
//         console.log(`Server is running on port ${port} .... 🌸`);
//     })
// }

// const httpServer = http.createServer((req, res) => {
//     const { url, method } = req;
//     console.log({ url, method });

//     if (url.startsWith("/user/") && method == "PATCH") {
//         const id = Number(url.split("/")[2]);
//         let body = "";

//         req.on("data", (chunk) => {
//             body += chunk;
//         })

//         req.on("end", () => {
//             const updates = JSON.parse(body);
//             const data = fs.readFileSync(USERS_FILE, "utf8");
//             const users = JSON.parse(data);

//             const userIndex = users.findIndex((u) => u.id == id);

//             if (userIndex == -1) {
//                 res.writeHead(404, { "Content-Type": "application/json" })
//                 res.end(JSON.stringify({ message: "User ID not found." }))
//             } else {
//                 users[userIndex] = { ...users[userIndex], ...updates };
//                 fs.writeFileSync(USERS_FILE, JSON.stringify(users));

//                 res.writeHead(200, { "Content-Type": "application/json" })
//                 res.end(JSON.stringify({ message: "User age updated successfully." }))
//             }
//         })
//     } else {
//         res.writeHead(404, { "Content-Type": "application/json" })
//         res.end(JSON.stringify({ message: "Invalid routing" }))
//     }
// })

// listen(port);

//______________________________________________________________________________________//

//Q3:
// const http = require("node:http");
// const fs = require("fs");
// const path = require("path");

// let port = 3000;
// const USERS_FILE = path.join(__dirname, "users.json");

// function listen(port) {
//     httpServer.listen(port, '127.0.0.1', 511, () => {
//         console.log(`Server is running on port ${port} .... 🌸`);
//     })
// }

// const httpServer = http.createServer((req, res) => {
//     const { url, method } = req;
//     console.log({ url, method });

//     if (url.startsWith("/user/") && method == "DELETE") {
//         const id = Number(url.split("/")[2]);

//         const data = fs.readFileSync(USERS_FILE, "utf8");
//         const users = JSON.parse(data);

//         const userIndex = users.findIndex((u) => u.id == id);

//         if (userIndex == -1) {
//             res.writeHead(404, { "Content-Type": "application/json" })
//             res.end(JSON.stringify({ message: "User ID not found." }))
//         } else {
//             users.splice(userIndex, 1);
//             fs.writeFileSync(USERS_FILE, JSON.stringify(users));

//             res.writeHead(200, { "Content-Type": "application/json" })
//             res.end(JSON.stringify({ message: "User deleted successfully." }))
//         }
//     } else {
//         res.writeHead(404, { "Content-Type": "application/json" })
//         res.end(JSON.stringify({ message: "Invalid routing" }))
//     }
// })

// listen(port);

//______________________________________________________________________________________//

//Q4:
// const http = require("node:http");
// const fs = require("fs");
// const path = require("path");

// let port = 3000;
// const USERS_FILE = path.join(__dirname, "users.json");

// function listen(port) {
//     httpServer.listen(port, '127.0.0.1', 511, () => {
//         console.log(`Server is running on port ${port} .... 🌸`);
//     })
// }

// const httpServer = http.createServer((req, res) => {
//     const { url, method } = req;
//     console.log({ url, method });

//     if (url == "/user" && method == "GET") {
//         const data = fs.readFileSync(USERS_FILE, "utf8");
//         const users = JSON.parse(data);

//         res.writeHead(200, { "Content-Type": "application/json" })
//         res.end(JSON.stringify(users))
//     } else {
//         res.writeHead(404, { "Content-Type": "application/json" })
//         res.end(JSON.stringify({ message: "Invalid routing" }))
//     }
// })

// listen(port);

//______________________________________________________________________________________//

//Q5:
// const http = require("node:http");
// const fs = require("fs");
// const path = require("path");

// let port = 3000;
// const USERS_FILE = path.join(__dirname, "users.json");

// function listen(port) {
//     httpServer.listen(port, '127.0.0.1', 511, () => {
//         console.log(`Server is running on port ${port} .... 🌸`);
//     })
// }

// const httpServer = http.createServer((req, res) => {
//     const { url, method } = req;
//     console.log({ url, method });

//     if (url.startsWith("/user/") && method == "GET") {
//         const id = Number(url.split("/")[2]);

//         const data = fs.readFileSync(USERS_FILE, "utf8");
//         const users = JSON.parse(data);

//         const user = users.find((u) => u.id == id);

//         if (!user) {
//             res.writeHead(404, { "Content-Type": "application/json" })
//             res.end(JSON.stringify({ message: "User not found." }))
//         } else {
//             res.writeHead(200, { "Content-Type": "application/json" })
//             res.end(JSON.stringify(user))
//         }
//     } else {
//         res.writeHead(404, { "Content-Type": "application/json" })
//         res.end(JSON.stringify({ message: "Invalid routing" }))
//     }
// })

// listen(port);