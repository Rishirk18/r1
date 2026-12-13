//Closure - inner function access the outer function variable

function display()
{
    let name = "dhivya"
    function print()
    {
        return name
    }
    return print
}

let d = display()
console.log(d())