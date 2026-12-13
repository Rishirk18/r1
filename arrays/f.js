//filter

let a=[3,4,5,6,7]

function odd(value)
{
    return value%2!=0
}

let g = a.filter(odd)
console.log(g)


//values which are greater than 4

function gtfour(value)
{
    return value>4
}

let h = a.filter(gtfour)
console.log(h)