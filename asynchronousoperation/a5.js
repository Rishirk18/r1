//await keyword
//Can be used only inside async function
async function generate()
{
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
        let number = Math.random()
        if(number>0.5)
        {
            resolve("greater")
        }
        else
        {
            reject(new Error('invalid value'))
        }
    },4000)
    })
}

async function display()
{
    try
    {
        let result = await generate()
        console.log(result)
    }
    catch(error)
    {
        console.log(error)
    }
}

display()