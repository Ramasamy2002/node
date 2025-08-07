const express=require("express")
const app=express()
const zod=require("zod")
const schema=zod.object({
    "user":zod.literal("sridhar"),
    "password":zod.string().length(3)
})
function inputval(req,res,next){
    const kidneyid=req.query.n
    if (kidneyid>2){
        res.send("sorry incorrect input")
    }
    else{
        console.log("passed")
        next()
    }
}
function authcheck(req,res,next){
    const user=req.headers["username"]
    const password=req.headers["pass"]
    const response=schema.safeParse({user,password})
    console.log(response.success)
    if (!response.success){
        res.send("invalid credentials")
    }
    else{
        next()
    }
}
app.get("/route1",inputval,authcheck,function(req,res){
    res.send("you are valid and you are healthy")
})
app.listen(3000,function(){
    console.log("listening to port 3000")
})