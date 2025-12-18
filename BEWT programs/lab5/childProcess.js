const {exec} = require("child_process");

exec('node --version',(error,stdout,stderr)=>{
    if(error){
        console.log(`Error: ${error}`);
        return;
    }
    else if(stdout){
        console.log(`STDOUT : ${stdout}`);
    }
    else{
        console.log(`STDERR : ${stderr}`);
    }
})

exec('python 1.py',(error,stdout,stderr)=>{
    if(error){
        console.log(`Error: ${error}`);
    }
    else if(stdout){
        console.log(`STDOUT : ${stdout}`);
    }
    else{
        console.log(`STDERR : ${stderr}`);
    }
})


