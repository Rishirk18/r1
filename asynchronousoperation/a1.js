function tasks()
{
    console.log("task1")
    setTimeout(()=>{
        console.log("task2")
    },4000)//asynchronous : time delayed //parallel

    console.log("task3")
}

tasks()