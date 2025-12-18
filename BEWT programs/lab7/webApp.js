const http = require('http');
const server = http.createServer((req,res)=>{
    res.setHeader('content-type','text/html');
    if(req.url === "/home"){
        res.end("Home Page");
    }
    else if(req.url === "/about"){
        res.end("About Page");
    }
    else{
        res.statusCode = 400;
        res.end("Page not loaded");
    }
})
server.listen(3000,()=>{
    console.log("Server at port 3000");
})