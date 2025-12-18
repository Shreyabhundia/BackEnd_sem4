const fs = require('fs');

try{
    const data = fs.readFileSync('hello.txt')
    console.log("Data: ",data.toString());
}catch(err){
    console.log("Error: ",err)
}