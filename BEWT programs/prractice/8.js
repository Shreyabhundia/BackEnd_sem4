const fs = require("fs");

fs.copyFile("source.txt", "backup.txt", (err) => {
    if (err) {
        console.error("Error copying file:", err);
        return;
    }
    console.log("File copied successfully from source.txt to backup.txt");
});
