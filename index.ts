let a : string = 'hello world'
console.log(a)

let age : Number = 25;
console.log(age)
let isActive : Boolean  = true;
console.log(isActive)
let number :number[] = [1,2,3];
console.log(number)
let string: string[] =['typeScript','React','react Native','Tailwind','Angular'];
console.log(string)

let data : any = 100;
data = 'hello world';
data = ["converted string",'converted bollean'];
data = [10,20,30,40,50,60,70,80,90,100,110,120];
data = true;
console.log(data)

let employee : {
    name : String,
    id : Number,
    location : String,
    role : String,
    phoneNumber : Number,
} = {

    name :'karthik',
    id : 1,
    location : 'visakhapatnam',
    role : 'Full stack developer',
    phoneNumber : 9686895658
    
}


console.log(employee)

// string

function add (oddNumber:Number,Name:string) : string {
    return `is age  ${oddNumber} and her name ${Name} `
}
let result = add(27,'karthik')
console.log(result)

//void data type

function greet() : void {
    console.log('i use the greet function with void data ,here the void no return type ')
}
greet()

