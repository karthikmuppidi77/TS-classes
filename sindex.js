"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
console.log("TypeScript");
let username = "Anu";
let age = 25;
let isActive = true;
let numbers = [10, 20, 30];
let names = ["Anu", "Suni", "Rani"];
let data = 100;
data = "Hello";
data = true;
let employee = {
    name: "Anu",
    age: 25,
    salary: 20000,
};
console.log(username);
console.log(age);
console.log(isActive);
console.log(numbers);
console.log(names);
console.log(data);
console.log(employee);
let course = "TypeScript";
let duration = "3";
let completed = false;
console.log(course);
console.log(duration);
console.log(completed);
function add(a, b) {
    return a + b;
}
console.log(add(4, 2));
function test() {
    console.log("It is a void function, so no return value.");
}
let employeeId;
employeeId = "Sunitha";
employeeId = 50;
function login(user) {
    console.log(user);
}
login("sunitha");
login(21323423);
let status;
status = "Pending";
status = "Success";
function displayUser(name, age) {
    console.log(name);
    if (age != undefined) {
        console.log(age);
    }
}
displayUser("Anu");
displayUser("Anu", 25);
let role = "Admin";
let product = {
    id: 4,
    name: "sunitha",
    price: 200,
};
let employees = [
    {
        id: 1,
        name: "sunitha",
        salary: 50000,
    },
    {
        id: 2,
        name: "anitha",
        salary: 30000,
    },
];
console.log(employees);
// datatype://unknown
let check = 200.34;
if (typeof check === "number") {
    console.log(check.toFixed());
}
// union Arrays
let value = ["karthik", 27, 'obama'];
console.log(value);
let num = [2, 3, 6];
let mnc = ['tcs', 'xtc global', 'infetic'];
console.log(num);
console.log(mnc);
let combine = ['IBM', 'QR-review', 3, 5];
console.log(combine);
//# sourceMappingURL=sindex.js.map