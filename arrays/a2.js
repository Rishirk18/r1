let a = [40, 90, 20, 40]
console.log("for loop")
for(let index=0; index<a.length;index++)
{
    console.log(a[index])
}

console.log("for in")

for(let index in a)
{
    console.log(a[index])
}

//element
console.log("for of")
for(let elements of a)
{
    console.log(elements)
}

console.log("for each")
a.forEach((element)=>{
    console.log(element)
})