const fs = require('fs');

if(fs.existsSync('config.json')){
    console.log("Found.");
}
else{
    console.log("NOT FOUND.");
}