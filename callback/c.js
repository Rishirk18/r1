//callback

function display(name, callback)
{
    console.log("hi "+ name)
    callback()
}

function wish()
{
    console.log("goodnight")
}

display("rishi", wish)