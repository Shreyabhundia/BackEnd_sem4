const fs = require('fs');

fs.mkdir('myData',(err)=>{
    if(err){
        if(err.code === 'EEXIST'){
            console.log("Folder already exists");
        }
        else{
            console.log("ERROR: ",err);
        }
        
    }
    console.log("Folder CREATED.");
})