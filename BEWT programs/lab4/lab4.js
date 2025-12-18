const path = require("path");
const os = require("os");

console.log(__dirname);
console.log(__filename);
console.log(path.basename(__filename))
console.log(path.extname(__filename))


console.log(path.join("users","arjun","documents","project"))

console.log(path.normalize("//folder//subfolder////file.txt"))

console.log(path.isAbsolute("//folder//subfolder//file.txt"))
console.log(path.isAbsolute("./lab4.js"))

console.log(path.resolve("folder","subfolder","app.js"))
//os
console.log(os.type())
console.log(os.version())
console.log(os.platform())
console.log(os.arch())

//memory in os
console.log((os.totalmem())/(1024*1024*1024))
console.log((os.freemem())/(1024*1024*1024))

//user details
console.log(os.userInfo())
//uptime 
console.log(os.uptime()/3600)


console.log(os.cpus())
console.log(os.networkInterfaces())

