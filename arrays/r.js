//reduce

let a = [3,4,5,6]

function addition(b,c)
{
    return b+c
}

//b=3 c=4 7=> b=7
//b=7 c=5 12=> b=12
//b=12 c=6 18

let r = a.reduce(addition)
console.log(r)