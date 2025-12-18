const fs = require('fs');

fs.appendFile('hello.txt','How are you doin!!',(err)=>{
    if(err){
        console.log("ERROR: ",err);
        return;
    }
    console.log("Successful");
})