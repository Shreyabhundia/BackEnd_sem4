const express = require('express');
const fs = require('fs');
const app = express();
//1 program
// app.get('/',(req,res)=>{
//     res.send("<h1>Hello world</h1>");
// })


//2 program

// app.get('/',(req,res)=>{
//     res.send("<h1>Home page</h1>");
// })
// app.get('/about',(req,res)=>{
//     res.send("<h1>About page</h1>");
// })
// app.get('/contact',(req,res)=>{
//     res.send("<h1>Contact us page</h1>");
// })
// app.use((req,res)=>{
//     res.status(404).send("PAge not found");
// })

//3 programmm

app.get('/',(req,res)=>{
    fs.readFile('home1.txt',(err,data)=>{
        if (err){
            res.send("ERROR: ",err);
            return;
        }
        else{
            res.send(data);
        }
    })
})

app.get('/about',(req,res)=>{
    fs.readFile('about.txt',(err,data)=>{
        if (err){
            res.send("ERROR: ",err);
            return;
        }
        else{
            res.send(data);
        }
    })
})
app.use((req,res)=>{
    res.status(404).send("PAge not found");
})
app.listen(3000,()=>{
    console.log("Server at port 3000");
})