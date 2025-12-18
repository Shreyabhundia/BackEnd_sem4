const fs = require('fs');

fs.unlink('myFile.txt',(err)=>{
    if(err){
        console.log("ERROR: ",err);
        return;
    }
    console.log("Deleted");
})