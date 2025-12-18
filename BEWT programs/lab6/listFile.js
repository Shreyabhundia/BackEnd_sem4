const fs = require('fs');

fs.readdir('../lab6',(err,data)=>{
    if(err){
        console.log("ERROR: ",err);
    }
    else{
        data.forEach(date => {
            console.log(date);
        });
    }


})