//asynchronous function
// handle the asynchronous operation
// return a promise
// async

async function display()
{
    console.log("asynchronous function with resolved promise")
    return 25;
}

display().then((result)=>{console.log(result)})

async function details()
{
    console.log("asynchronous function with rejected promise")
    throw new Error("error")
}
details().catch((error)=>{console.log(error)})