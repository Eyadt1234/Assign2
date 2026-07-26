//Part 1: Node.js Core Modules


//Q1:
function showInfo() {
    console.log({ File: __filename, Dir: __dirname });
}
showInfo();

//_________________________________________________________________________//

//Q2:
const path = require("node:path");
function f_Name(Path) {
    return path.basename(Path);
}
console.log(f_Name("/user/files/report.pdf"));

//_________________________________________________________________________//

//Q3:
const path = require("node:path");
function create(objPath) {
    return path.format(objPath);
}
console.log(create({ dir: "\\folder", name: "app", ext: ".js" }));

//_________________________________________________________________________//

//Q4:
const path = require("node:path");
function extension(filePath) {
    return path.extname(filePath);
}
console.log(extension("/docs/readme.md"));

//_________________________________________________________________________//

//Q5:
const path = require("node:path");
function parse(F_Path) {
    const parsed = path.parse(F_Path);
    return { Name: parsed.name, Ext: parsed.ext };
}
console.log(parse("/home/app/main.js"));

//_________________________________________________________________________//

//Q6:
const path = require("node:path");
function absolutePath(f_Path) {
    return path.isAbsolute(f_Path);
}
console.log(absolutePath("/home/user/file.txt"));

//_________________________________________________________________________//

//Q7:
const path = require("node:path");
function join(...segments) {
    return path.join(...segments);
}
console.log(join ("src", "componnts", "App.js"));

//_________________________________________________________________________//

//Q8:
const path = require("node:path");
function resolve(Path) {
    return path.resolve(Path);
}
console.log(resolve("./index.js"));

//_________________________________________________________________________//

//Q9:
const path = require("node:path");
function join2Paths(path1, path2) {
    return path.join(path1, path2);
}
console.log(join2Paths("/folder1", "folder2/file.txt"));

//_________________________________________________________________________//

//Q10:
const fs = require("node:fs");
const path = require("node:path");
const filePath = path.resolve("./data.txt");
function deleteAsync(f_Path) {
    fs.unlink(f_Path, (err) => {
        if (err) {
            console.log("Error deleting file:", err.message);
        }
        console.log(`${path.basename(f_Path)} is deleted 👌.`);
    });
}
deleteAsync(filePath);

//_________________________________________________________________________//

//Q11:
const path = require("node:path");
const fs = require("node:fs");

function createF(dirPath) {
    fs.mkdirSync(dirPath);
    return "Success 👌";
}

console.log(createF("./data"));

//_________________________________________________________________________//

//Q12:
const { EventEmitter } = require("node:events");
const event = new EventEmitter()
event.on("s", () => {
    console.log("Welcome event triggered");
});
event.emit("s");

//_________________________________________________________________________//

//Q13:
const { EventEmitter } = require("node:events");
const event = new EventEmitter()
event.on("login", (username) => {
    console.log(`User logged in: ${username}`);
});
event.emit("login", "Eyad");

//_________________________________________________________________________//

//Q14:
const path = require("node:path");
const fs = require("node:fs");

function readAsync(f_Path) {
    const content = fs.readFileSync(f_Path, 'UTF-8');
    console.log(content);
}

readAsync("./note.txt");

//_________________________________________________________________________//

//Q15:
const path = require("node:path");
const fs = require("node:fs");

function writeAsync(filePath, content) {
    fs.writeFile(filePath, content, (err) => {
        if (err) {
            console.log("Error writing file:", err.message);
        }
        console.log("Written successfully");
    });
}
writeAsync("./async.txt", "Saved. 👌");

//_________________________________________________________________________//

//Q16:
const path = require("node:path");
const fs = require("node:fs");

function pathExists(target) {
    return fs.existsSync(target);
}
console.log(pathExists("./note.txt"));

//_________________________________________________________________________//

//Q17:
const os = require("node:os");
function osInfo() {
    return { Platform: os.platform(), Arch: os.arch() };
}
console.log(osInfo());

//_________________________________________________________________________//

//Q18:
const path = require("node:path");
const fs = require("node:fs");

function readFile(filePath) {
    const readStream = fs.createReadStream(filePath, { encoding: 'utf8' });

    readStream.on("data", (chunk) => {
        console.log({ chunk });
    });
}
readFile("./big.txt");

//_________________________________________________________________________//

//Q19:
const path = require("node:path");
const fs = require("node:fs");

function copyWithStream(sourcePath, destPath) {
    const readStream = fs.createReadStream(sourcePath);
    const writeStream = fs.createWriteStream(destPath);
    readStream.pipe(writeStream);
    writeStream.on("finish", () => {
        console.log("File copied using streams");
    });
}
copyWithStream("./source.txt", "./dest.txt");

//_________________________________________________________________________//

//Q20:
const path = require("node:path");
const fs = require("node:fs");
const zlib = require("node:zlib");

function compress(sourcePath, destPath) {
    const readable = fs.createReadStream(sourcePath);
    const writable = fs.createWriteStream(destPath);
    const gzip = zlib.createGzip();

    require("stream").pipeline(readable, gzip, writable, (err) => {
        if (err) {
            console.log("Pipeline failed:", err.message);
            return;
        }
        console.log("File compressed successfully");
    });
}
compress("./data.txt", "./data.txt.gz");