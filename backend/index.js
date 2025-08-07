const express=require("express")
const bodyparser=require("body-parser")
const user=require("./routes/user")
const app=express()
app.use(bodyparser.json())
app.use("/api",user)

app.listen(3000,function(){
    console.log("server connected")
})

