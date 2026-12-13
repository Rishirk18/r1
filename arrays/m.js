//map:common action to each and every element

let a = [40,2,6,7,8]

function add(value)
{
    return value+5
}

//arrayname.map(functionname)

let b = a.map(add)
console.log(b)

let p = [1,2,6,7,8]

function multiply(v)
{
    return v*3
}


let q = p.map(multiply)
console.log(q)