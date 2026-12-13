// try: code which may throw an error
// catch: will be executed when error occurs
// finally: always executes

try{
    console.log(7/x)
}
catch(error)
{
    console.log(error.message)
}
finally{
    console.log("bye")
}