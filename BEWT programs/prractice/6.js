const fs = require("fs");

fs.mkdir("my-data", (err) => {
    if (err) {
        if (err.code === "EEXIST") {
            console.log("Folder 'my-data' already exists.");
        } else {
            console.error("Error creating folder:", err);
        }
        return;
    }
    console.log("Folder 'my-data' created successfully!");
});
