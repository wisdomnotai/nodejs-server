const http = require("node:http");
const server = http.createServer((req,res) =>{
    if (req.url === "/"){
        res.statusCode = 200;
        res.end("welcome to the home");
    } else if(req.url === "/about"){
        res.statusCode = 200;
        res.end("welcome to the about page");
    } else if(req.url === "/contact"){
        res.statusCode = 200;
        res.end("welcome to the contact page");
    }else{
        res.statusCode = 404;
        res.end("404 - page not found");
    }
});
server.listen(3000,()=>{
    console.log(process.env.PORT);
    console.log(process.env.APP_NAME);
    console.log("Server running on port 3000")
});