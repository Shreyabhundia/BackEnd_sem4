const http = require('http');
const fs = require('fs');

const server = http.createServer((req,res)=>{
    res.setHeader('content-type','text/html');
    if(req.url === '/home'){
        fs.readFile('home.txt',(err,data)=>{
            if (err){
                console.log("ERROR: ",err);
                return;
            }
            else{
                res.end(data);
            }
        })
    }
    else if(req.url === '/about'){
        fs.readFile('about.txt',(err,data)=>{
            if (err){
                console.log("ERROR: ",err);
                return;
            }
            else{
                res.end(data);
            }
        })
    }
    else{
        res.end("Page not loaded");
    }
})

server.listen(3000,()=>{
    console.log("Server at port 3000");
})