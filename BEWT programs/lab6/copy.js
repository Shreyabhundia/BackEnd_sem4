const fs = require('fs');

fs.copyFile('hello.txt','copied.txt',(err)=>{
    if(err){
        console.log("ERROR: ",err);
        return;
    }
    else{
        console.log("Copied successfully");
    }
})