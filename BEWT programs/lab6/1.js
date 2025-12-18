const fs = require("fs");

fs.readFile('temp.txt',(err,data)=>{
    if (err){
        console.log("ERROR: ",err);
        return;
    }
    console.log("DATA: ",data.toString());
})