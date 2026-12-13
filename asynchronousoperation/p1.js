let p = new Promise((resolve,reject)=>{
    let number = 2
    setTimeout(()=>{
        if(number%2==0)
        {
            resolve("number is even")
        }

        else
        {
            reject("number is odd")
        }
    },4000)
})

p.then((result)=>{console.log(result)})
.catch((error)=>{console.log(error)})
.finally(()=>{console.log("bye")})

//resolve stores in result variable
//reject stores in reject variable