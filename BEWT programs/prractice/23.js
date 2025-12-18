const fs = require("fs");

if (fs.existsSync("config.json")) {
    console.log("config.json exists in the current directory.");
} else {
    console.log("config.json does NOT exist in the current directory.");
}
