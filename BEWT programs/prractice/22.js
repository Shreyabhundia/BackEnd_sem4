const fs = require("fs");

fs.watch("watchme.txt", (eventType) => {
    if (eventType === "change") {
        console.log("File Changed");
    }
});
