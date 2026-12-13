//Closure - inner function access the outer function variable

function display()
{
    let age = 27
    function print()
    {
        return age
    }
    return print
}

let d = display()
console.log(d())
