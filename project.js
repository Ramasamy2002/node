const express=require("express")
const bodyparser=require("body-parser")
const mongoose=require("mongoose")
const jwt=require("jsonwebtoken")
const jwtkey="1234"

mongoose.connect("mongodb+srv://sridhartcr5865:sridhar5865@cluster0.80xwn.mongodb.net/testing").then(function(){
    console.log("connected to database")
})


const user=mongoose.model("userdetails",{username:String,password:String})

const app=express()
app.use(bodyparser.json())

async function userexist(req,res,next){
    un=req.body.username
    pd=req.body.password
    let array=await user.find({ username:un,password:pd});
    if (array.length!=0){
        res.json({msg:"user already exits"})
      
    }else{
        const detail=new user({username:un,password:pd})
        detail.save().then(function(){
            console.log("data has been added")
        })
        next()
    }
}

async function usercheck(req,res,next){
    un=req.body.username
    pd=req.body.password
    let array=await user.find({ username:un,password:pd});
    if (array.length==0){
        res.json({msg:"please do signup first"})
      
    }else{
        next()
    }
}

function authenticate(req,res,next){
  try{
    const token=req.headers.authorization
    const response=jwt.verify(token,jwtkey)
    next()
  }
  catch{
    res.json({msg:"not authenticated user"})
  } 
}

app.post("/signup",userexist,function(req,res){
    un=req.body.username
    pd=req.body.password
    const tn=jwt.sign({username:un},jwtkey)
    res.json({msg:"signu up successfull",token:tn})
})

app.post("/signin",usercheck,authenticate,function(req,res){
    un=req.body.username
    pd=req.body.password
    const tn=jwt.sign({username:un},jwtkey)
    res.json({msg:"signin successfull",token:tn})
})

app.get("/dashboard",authenticate,function(req,res){
    res.send("dashboard is rendered")
})

app.use(function(err,req,res,next){
    res.send("something messed up with the server")
    next()
})

app.use(function(req,res){
    res.send("please check the route")
})
app.listen(3000,function(){
    console.log("port is in running on 3000")
})