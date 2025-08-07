const moongoose=require("mongoose")
moongoose.connect("mongodb+srv://sridhartcr5865:sridhar5865@cluster0.80xwn.mongodb.net/details")
const user=moongoose.model("users",{name: String,username:String,password:String})

const detail=new user({name:"sridhar",username:"ramasamy",password:"sri5865"})
detail.save().then(function(){
    console.log("data has been added")
})