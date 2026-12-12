
// interfgace is nothing but structure of object
interface Student {
    id:number,
    name: string,
    class: number,
    section:string,
    rank: number,
    getName():string
}

interface Student {
    Number: number,
    remark:string,
    getNumber(): number

}

//interface declaration merging

const studentdetails:Student = {

    id:1,
    name: 'promod',
    class: 6,
    section:'B',
    rank: 24,
    Number: 9998887766,
    remark:'good',
    getName() {
        return 'sunil'
    },

     getNumber() {
         return 9998887766
     },


}
console.log(studentdetails.getName())
console.log(studentdetails.getNumber())


// ******************** interface extend ********************//

interface Senior {
    name: string,
    experience : number
}

interface Junior extends Senior{
   role : string,
   salary : number
   
}

const employeedetails:Junior = {
  name :'karthik muppidi',
  experience : 2,
  role : 'full stack developer',
  salary : 25000
}
console.log(employeedetails)

