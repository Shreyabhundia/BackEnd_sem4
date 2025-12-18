const fs = require('fs');

fs.writeFile('hello.txt','how are you doing',(err)=>{
    if(err){
        console.log("ERROR: ",err);
        return;

    }
    console.log("Successful");
})