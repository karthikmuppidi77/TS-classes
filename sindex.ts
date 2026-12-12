console.log("TypeScript");

let username: string = "Anu";

let age: number = 25;

let isActive: boolean = true;

let numbers: number[] = [10, 20, 30];

let names: string[] = ["Anu", "Suni", "Rani"];

let data: any = 100;

data = "Hello";

data = true;

let employee: {
  name: string;
  age: number;
  salary: number;
} = {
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

function add(a: number, b: number): number {
  return a + b;
}

console.log(add(4, 2));

function test(): void {
  console.log("It is a void function, so no return value.");
}

let employeeId: number | string;

employeeId = "Sunitha";
employeeId = 50;

function login(user: string | number): void {
  console.log(user);
}

login("sunitha");
login(21323423);

let status: "Pending" | "Success" | "Failed";

status = "Pending";
status = "Success";

function displayUser(name: string, age?: number): void {
  console.log(name);
  if (age != undefined) {
    console.log(age);
  }
}

displayUser("Anu");
displayUser("Anu", 25);

// custom return type

type UserRole = "Admin" | "User" | "Guest";
let role: UserRole = "Admin";

type Product = {
  id: number;
  name: string;
  price: number;
};


let product: Product = {
  id: 4,
  name: "sunitha",
  price: 200,
};

type Employee = {
  id: number;
  name: string;
  salary: number;
};

let employees: Employee[] = [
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

let check: unknown = 200.34;
if(typeof check === "number"){
  console.log(check.toFixed())
}

// union Arrays

let value : (string | number)[] =["karthik",27,'obama'];
console.log(value)

let num:Array<number> = [2,3,6]
let mnc : Array<string> = ['tcs','xtc global','infetic']
console.log(num)
console.log(mnc)

let combine :Array<number|String> = ['IBM','QR-review',3,5]
console.log(combine)


