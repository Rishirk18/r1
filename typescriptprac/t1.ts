//variables

/*
let n1:number = 23
let n2:string = "practice"
let n3:boolean = true

console.log(n1)
console.log(n2)
console.log(n3)

let a:any = "hello"
a= 45
a= true
*/

//Array

/*
let nu:number[]=[4,5,6,7,8]
console.log(nu)

const flowers:Array<string> = ["Rose", "Lily" , "Sunflower"]
console.log(flowers)

const cand:[number,string] = [21, "Rishi"]
console.log(cand)

const rol:(number | string)[] = ["Morning", 7, "Evening", 4]
console.log(rol)
*/

//enum

/*
enum Status{
    NotFound = 404,
    Success = 200,
    Accepted = 202,
    BadRequest = 400
}

console.log(Status.NotFound)
console.log(Status.Accepted)

enum Animal{
    Tiger = 1,
    Lion,
    Elephant,
    Cheetah
}

console.log(Animal.Tiger)
console.log(Animal.Cheetah)
*/

//functions

/*function pri(){
    console.log("hello")
}
*/
function add(n1:number,n2:number){
    console.log(n1+n2)
}

function mul(m1:number,m2:number):number{
    let res = m1*m2
    return res
}


add(2,3)
console.log(mul(5,6))

const sub = (x1:number,y1:number)=>{
    return x1-y1
}

console.log(sub(5,2))

//Generics

function display<T>(value:T):T{
    return value
}

console.log(display<number>(10))
console.log(display("Rishi"))