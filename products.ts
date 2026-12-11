type productStatus = "Available" | "Out of Stock";

type Product = {
  id: number;
  name: string;
  price: number;
  status: productStatus;
};

let products: Product[] = [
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

function getProducts(): Product[] {
  return products;
}
console.log(getProducts())

function getProductById(id: number): Product | undefined {
  return products.find((item) => item.id === id);
}

function calculateTotal(): number {
  return products.reduce((total, product) => total + product.price, 0);
}

console.log(getProducts());
console.log(getProductById(1));
console.log(calculateTotal());

