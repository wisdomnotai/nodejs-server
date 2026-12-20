// const http = require("node:http");
// const server = http.createServer((req,res) =>{
//     if (req.url === "/"){
//         res.statusCode = 200;
//         res.end("welcome to the home");
//     } else if(req.url === "/about"){
//         res.statusCode = 200;
//         res.end("welcome to the about page");
//     } else if(req.url === "/contact"){
//         res.statusCode = 200;
//         res.end("welcome to the contact page");
//     }else{
//         res.statusCode = 404;
//         res.end("404 - page not found");
//     }
// });
// server.listen(3000,()=>{
//     console.log(process.env.PORT);
//     console.log(process.env.APP_NAME);
//     console.log("Server running on port 3000")
// });

const http = require("node:http");
const fs = require("node:fs");

const server = http.createServer((req,res) => {
    let filePath = "";
    if (req.url === "/"){
        filePath = "./pages/index.html";
    }else if (req.url === "/about"){
        filePath = "./pages/about.html";
    }else if(req.url ==="/contact"){
        filePath = "./pages/contact.html";
    }else{
        filePath = "./pages/404.html";
        res.statusCode=404;
    }
    fs.readFile(filePath,(err,data)=>{
        if(err){
            res.statusCode = 500;
            res.end("Internal Server Error");
            return;
        }
        res.setHeader("content-Type","text/html");
        res.end(data);
    });
   
})
const PORT = process.PORT || 3000;

 server.listen(PORT,() => {
        console.log(`server running on port ${PORT}`);
    });