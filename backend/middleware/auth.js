const jwt=require("jsonwebtoken")

function authorization(req,res,next){
    const token=req.headers.authorization
    console.log(token)
    try{
        jwt.verify(token,"123456")
        next()
    }
    catch{
        res.json({msg:"not authorized"})
    }
}
module.exports=authorization