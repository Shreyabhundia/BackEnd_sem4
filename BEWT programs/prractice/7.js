const fs = require("fs");

fs.readdir("documents", (err, files) => {
    if (err) {
        console.error("Error reading folder:", err);
        return;
    }

    console.log("Files in documents/:");
    files.forEach((file) => {
        console.log(file);
    });
});
