/*
syntax: function functionname()
{
return
}
syntax for calling:
console.log(functionname())
let variable = functionname()
console.log(variable)
*/

function calculation()
{
    let a = 3
    let b = 6
    let c = 8
    return a+b+c
}

console.log("result is " + calculation())
let r = calculation()
console.log("result is " + r)

function areaRec()
{
    let l = 4
    let b = 7
    return l*b
}

console.log("Area is " + areaRec())
let Rec = areaRec()
console.log("Area is " + Rec)


function display(name)
{
    return name
}

console.log("Hi " + display('Dhivya'))
let N = display("Rishi")
console.log("Hi " + N)


function bmi(height, weight)
{
    return weight/(height*height)
}

console.log("BMI is " + bmi(1.75,75))
let B = bmi(1.65,70)
console.log("BMI is " + B)