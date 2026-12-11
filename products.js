"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let products = [
    {
        id: 1,
        name: "abc",
        price: 1000,
        status: "Available",
    },
    {
        id: 2,
        name: "pqr",
        price: 2000,
        status: "Out of Stock",
    },
    {
        id: 3,
        name: "xyz",
        price: 3000,
        status: "Available",
    },
];
function getProducts() {
    return products;
}
console.log(getProducts());
function getProductById(id) {
    return products.find((item) => item.id === id);
}
function calculateTotal() {
    return products.reduce((total, product) => total + product.price, 0);
}
console.log(getProducts());
console.log(getProductById(1));
console.log(calculateTotal());
//# sourceMappingURL=products.js.map