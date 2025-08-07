const express=require("express")
const app=express()
const bodyparser=require("body-parser")
const mongoose=require("mongoose")
const jwt=require("jsonwebtoken")
const zod=require("zod")
const jwtsecret="123sri"

mongoose.connect("mongodb+srv://sridhartcr5865:sridhar5865@cluster0.80xwn.mongodb.net/userdb").then(function(){
    console.log("connected to db")
})
const table=mongoose.model("details",{username:String,password:String})


app.use(bodyparser.json())

async function checkavail(req,res,next){
    const uname=req.body.username
    const upass=req.body.password
    const response=await table.findOne({username:uname})
    if (response){
        res.send("user already exist please use different name")
    }
    else{
        next()
    }

}
function dataauth(req,res,next){
      const schema=zod.object({username:zod.string().email(),password:zod.string().min(5)})
      const udata=req.body
      const response=schema.safeParse(udata)
      if (!response.success){
        res.send("enter valid data")
      }
      else{
        next()
      }
}
async function useravail(req,res,next){
    const uname=req.body.username
    const upass=req.body.password
    const response=await table.findOne({username:uname,password:upass})
    if (!response){
        res.send("please signup first")
    }
    else{
        next()
    }

}
function Authenticate(req,res,next){
    try{
        const authtoken=req.headers.authorization
        jwt.verify(authtoken,jwtsecret)
        next()
    }
    catch{
        res.send("invalid token")
    }
}

app.post("/signup",dataauth,checkavail,function(req,res){
    const uname=req.body.username
    const upass=req.body.password
    const data=new table({username:uname,password:upass})
    data.save()
    const token=jwt.sign({uname,upass},jwtsecret)
    res.json({msg:"signup successfull",token:token})
})
app.post("/signin",dataauth,useravail,function(req,res){
    const uname=req.body.username
    const upass=req.body.password
    const token=jwt.sign({uname,upass},jwtsecret)
    res.json({msg:"sigin successfull",token:token})
})

app.use(function(err,req,res,next){
    res.send("something messed up with the server")
    next()
})

app.use(function(req,res){
    res.send("please check the route")
})

app.listen(3000,function(){
    console.log("listening to port 3000")
})
