//object: variable, key value pair
//functions inside it
//key-> need not to be in quotes

let o={
    name: "rishi",
    age:29,
    address: "trichy",
    addition: function()
    {
        let a = 40
        let b = 20
        console.log("addition is", (a+b))
    },
    sub:function()
    {
        let m = 4
        let n = 3
        return m-n
    }
}
console.log(o.name)
console.log(o.age)
console.log(o.address)
o.addition()
console.log(o.sub())