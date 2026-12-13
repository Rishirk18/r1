async function finding()
{
return new Promise((resolve,reject)=>{
    //randm=> generate a number between 0 and 1
    let number = Math.random
    setTimeout(()=>{
        if(number>0.5)
        {
            resolve("pass")
        }

        else
        {
            reject("fail")
        }
    },4000)
})
}

finding().then((result)=>{console.log(result)})
.catch((error)=>{console.log(error)})


//resolve stores in result variable
//reject stores in reject variable