const express=require("express")
const app=express()
const bodyparser=require("body-parser")
const jwt =require("jsonwebtoken")
const jwtkey="1234"
let  token=""
allusers=[
    {username:"ramasamy",
    password:"123"
    },
    {
        username:"sridhar",
        password:"sri"
    },
    {
        username:"ram",
        password:"sridhar"
    }
]
function userexist(details){
    for (i=0;i<=allusers.length;i++){
        if (allusers[i].username==details){
            return true
        }
        }
    
    return false
}
function checkuser(req,res,next){
    let details=req.body.username
    console.log(details)
    console.log(userexist(details))
    if (!userexist(details)){
        res.send("invalid user")
    }
    else{
    token=jwt.sign(details,jwtkey)
    console.log(token)
    next()
    }

}

function auth(req,res,next){
    try{
        const decoded=jwt.verify(req.headers["authorization"],jwtkey)
        console.log(decoded)
        next()
    }
    catch{
        res.send("invalid token")
    }
}
app.use(bodyparser.json())
app.post("/signin",checkuser,function(req,res){
    res.send(token)
})
app.get("/users",auth,function(req,res){
    res.json(allusers)
})
app.listen(3000,function(){
    console.log("server is up")
})