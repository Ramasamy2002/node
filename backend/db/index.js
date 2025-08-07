const mongoose=require("mongoose")
const { string } = require("zod")

mongoose.connect("mongodb+srv://sridhartcr5865:sridhar5865@cluster0.80xwn.mongodb.net/backend1").then(function(){
    console.log(" database connected successfully")
})

const schema=mongoose.Schema({
    username:String,
    password:String

})
const model=mongoose.model("table1",schema)
module.exports={model}