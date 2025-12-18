const url = require("url");

const givenUrl = "https://example.com/products/item?category=books&id=123";

const parsedUrl = new url.URL(givenUrl);

console.log("Protocol:", parsedUrl.protocol);
console.log("Hostname:", parsedUrl.hostname);
console.log("Pathname:", parsedUrl.pathname);
console.log("Query Parameters:");

parsedUrl.searchParams.forEach((value, key) => {
    console.log(`  ${key}: ${value}`);
});
        