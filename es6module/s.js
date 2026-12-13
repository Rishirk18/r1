//spread operator: divide the iterables into individual element
//...

function display(e1,e2,e3)
{
    console.log(e1,e2,e3)
}

display(...'hii')

//rest operator: collects multiple elements into one array

function details(...value)
{
    console.log(value)
}

details('h','e','l','l','o')