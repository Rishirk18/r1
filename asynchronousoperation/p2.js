let p = new Promise((resolve,reject)=>{
    let number = Math.random()
    setTimeout(()=>{
        console.log(number)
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

p.then((result)=>{console.log(result)})
.catch((error)=>{console.log(error)})

//resolve stores in result variable
//reject stores in reject variable