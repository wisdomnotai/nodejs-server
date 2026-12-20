const fs = require("node:fs");
console.log("1. starting");
fs.writeFileSync("message.txt","I am becoming a backend engineer");
fs.readFile("message.txt","utf8",(err,data) => {
    if (err){
        console.log("error: ", err.message);
        return;
    }
    console.log("2. File content:", data);
});
console.log("finished");
// fs.writeFileSync("message.txt","I am a backend engineer");
// let file = fs.readFileSync("message.txt","utf8");
// console.log(file);
// fs.appendFileSync("message.txt","\nI claim the ai/backend engineer role in 2027");
// file = fs.readFileSync("message.txt","utf8");
// console.log(file);
// fs.unlinkSync("message.txt");
// console.log(file);