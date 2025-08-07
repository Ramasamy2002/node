const express=require("express")
const app=express()
const bodyparser=require("body-parser")
const zod=require("zod")
const mongoose=require("mongoose")
const jwt=require("jsonwebtoken")
const secret="12345678"

mongoose.connect("mongodb+srv://sridhartcr5865:sridhar5865@cluster0.80xwn.mongodb.net/detailsrecall").then(function(){
    console.log("connecte to database")
})
const table=mongoose.model("details",{name:String,pass:String})
app.use(bodyparser.json())


function Validitateuser(req,res,next){
    const schema=zod.object({
        name:zod.string().email(),
        pass:zod.string().min(4)
    })
    const data=req.body
    const response=schema.safeParse(data)
    console.log(response)
    if(!response.success){
        res.send("please enter the details correctly")
    }
    else{
        next()
    }
}
async function usercheck(req,res,next){
    const email=req.body.name
    const upass=req.body.pass
    console.log(email,upass)
    const found=await table.findOne({name:email})
    if (found){
        res.send("user already exists please do login")
    }
    else{
        const detail=new table({name:email,pass:upass})
        detail.save()
        next()
    }
   

}
async function userlog(req,res,next){
    const email=req.body.name
    const upass=req.body.pass
    console.log(email,upass)
    const found=await table.findOne({name:email})
    if (!found){
        res.send("user does not exists please do singin first")
    }
    else{
       next()
    }
   

}
function userauth(req,res,next){
    try{
    const tokend=req.headers.authorization
    jwt.verify(tokend,secret)
    next()
    }
    catch{
        res.send("unauthorized user")
    }

}

app.post("/routesignin",Validitateuser,usercheck,function(req,res){
    const data=req.body
    const token=jwt.sign(data,secret)
    res.json({"token":token,"msg":"signed in"})
})
app.post("/routelogin",Validitateuser,userlog,userauth,function(req,res){
    const tokend=req.headers.authorization
    res.json({"token":tokend,"msg":"logedin in"})
})
app.get("/route1",userauth,function(req,res){
    res.send("hello world")
})
app.use(function(err,req,res,next){
    res.send("please enter valid data")
    next()
})
app.use(function(req,res){
    res.send("unauthorized route")
})
app.listen(3000,function(){
    console.log("server connected")
})