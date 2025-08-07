// const express=require("express")
// const bodyparser=require("body-parser")
// const zod=require("zod")

// const app=express()

// const schema=zod.object({
//     email:zod.string().email(),
//     pass:zod.string().min(5)
// })

// app.use(bodyparser.json())

// function authentication(req,res,next){
//     const details=req.body
//     const response=schema.safeParse(req.body)
//     if (!response.success){
//         res.send("invalid credentials")
//     }
//     else{
//         next()
//     }
// }

// app.get("/dashboard",function(req,res){
//     res.send("dashboard")
// })

// app.post("/signup",authentication,function(req,res){
//     res.send("welcome to our service")
// })

// app.use(function(err,req,res,next){
//     res.send("sorry something messed up with server")
// })
// app.use(function(req,res){
//     res.send("please check the route you entered")
// })




// app.listen(3000,function(){
//     console.log("listening to port 3000")
// })
const jwt=require("jsonwebtoken")

const pass="1234"

const token=jwt.sign({user:"ramasamy",pass:"sridhar"},pass)

console.log(token)

const result=jwt.verify(token,"1234")
console.log(result)