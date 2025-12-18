const fs = require('fs');

fs.watch('hello.txt',(eventType,fileName)=>{
    if(fileName === 'hello.txt'){
        console.log(`Event type = ${eventType}, File name = ${fileName}`);
    }
})