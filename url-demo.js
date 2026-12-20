const myURL = new URL(
    "https://shop.com/products?id=100&category=laptop&brand=lenovo"
);
console.log(myURL.hostname);
console.log(myURL.pathname);
console.log(myURL.searchParams.get("id"));
console.log(myURL.searchParams.get("category"));
console.log(myURL.searchParams.get("brand"));