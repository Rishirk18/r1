async function finding()
{
return new Promise((resolve,reject)=>{
    
    let number = 10
    setTimeout(()=>{
        if(number%5==0)
        {
            resolve("Divisible")
        }

        else
        {
            reject("Not Divisible")
        }
    },4000)
})
}

finding().then((result)=>{console.log(result)})
.catch((error)=>{console.log(error)})