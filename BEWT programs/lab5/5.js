const base = new URL("https://example.com/");

base.pathname = "products/item";

base.searchParams.append("category", "electronics");
base.searchParams.append("id", "5001");

console.log("Final URL:", base.toString());
