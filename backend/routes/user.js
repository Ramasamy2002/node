const {Router}=require("express")
const {model}=require("../db")
const jwt=require("jsonwebtoken")
const authorization=require("../middleware/auth")
const router =Router()


router.post("/signup",async function(req,res){
    const details=req.body

    const name=details.username
    const pass=details.password

    const data=await model.findOne({username:name})
    console.log(data)
    if (data){
        res.json({msg:"already user exist"})
    }
    else{
    await model.create({username:name,password:pass})
    res.json({msg:"user created successfully"})
    }
})
router.post("/sigin",async function(req,res){
    const details=req.body

    const name=details.username
    const pass=details.password

    const data=await model.find({username:name})
    if (data){
        const token=jwt.sign({name},"123456")
        res.json({msg:"user signed in successs",token:token})
    }
    else{
        res.json({msg:"user doesnot exist"})
    }


})
router.get("/users",authorization,async function(req,res){
    const data=await model.find({})
    res.json({data})
})
module.exports=router