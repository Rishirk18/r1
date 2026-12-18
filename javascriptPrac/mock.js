/*
function avg(a, b, c, d){
    let n1 = a
    let n2 = b
    let n3 = c
    let n4 = d
    let n = (n1+n2+n3+n4)/4
    return n
}

let res = avg(3,4,5,6)
console.log(res)


function nam(a1,a2,a3,a4,a5){
    console.log("Name is", a1,a2,a3,a4,a5)
}

nam(..."Rishi")


let t=70
do{
    console.log(t)
    t=t-7
}while(t>=7)
*/

/*
let year = 2020
if(year%4==0 & year%400==0){
    console.log("Leap year")
}
else{
    console.log("Not a leap year")
}

function areaT(callback, b, h){
    let a1 = 0.5*b*h
    console.log(a1)
    callback
}

function areaS(side){
    let a2 = side*side
    console.log(a2)
}

areaT(areaS(4), 2, 3)
*/

/*
async function det(){
    let na = "Rishi"
    console.log(na)
    setTimeout(()=>{
        let addr = "Coimbatore"
        console.log(addr)
    },6000)
    let color = "Blue"
    console.log(color)
}

det()

let A = [20, 90, 90, 20, 40]
delete(A[1])
console.log(A)
delete(A[2])
console.log(A)

for(let index in A){
    console.log(A[index])
}
*/

/*
let train = {
    coursename : "Playwright with Javascript",
    courseduration: "1 Month",
    trainername: "Dhivya"
}

console.log(train)
const {coursename,courseduration,trainername} = train
console.log(coursename)
console.log(courseduration)
console.log(trainername)
*/

/*
let nam1 = "Rishi"

function avg1(x1,y1,z1){
    let av = (x1+y1+z1)/3
    return av
}

export {nam1,avg1}
*/
/*
function courseN(cname){
    for(let count=1;count<=20;count++){
        console.log(cname)
    }
}

courseN("Playwright with Javascript")
*/
/*
let data = `{
    "Name" : "Rishi",
    "Age" : 27,
    "Address" : "Coimbatore",
    "Height" : "175cm",
    "Weight" : "75Kg"
}`
console.log(data)

let obj = JSON.parse(data)
console.log(obj)
*/
/*
function periS(side1){
    return new Promise(resolve=> {

    setTimeout(()=>{
        let P = 4*side1
        resolve(P)
    },4000)
})
}

async function res() {
    let result = await periS(5)
    console.log(result)
}

res()
*/

let prom1 = new Promise((resolve, reject) => {
    let num0 = 5
    if(num0>4){
        resolve("Greater")
    }
    else{
        reject(new Error("Lesser"))
    }
})
prom1.then((message)=>{console.log(message)})
.catch((error)=>{console.error(error)})


let prom2 = new Promise((resolve, reject) => {
    setTimeout(()=>{
        let Num = 3
        if(Num>5){
            resolve(Bigger)
        }
        else{
            reject(new Error('Smaller'))
        }
    },4000)
})
prom2.then((result)=>{console.log(result)})
.catch((error)=>{console.error(error)})