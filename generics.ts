// generics is nothing but to reuseable code that works with different data types

function getNumber(value:number) :number{
    return value
}
console.log(getNumber(20))

function getString(value:string) :string{
    return value
}

function getBoolean(value:boolean) :boolean{
    return value
}

function getResult<T>(result:T): T {
    return result
}
console.log(getResult<number>(20))
console.log(getResult<string>('karthik'))
console.log(getResult<boolean>(true))