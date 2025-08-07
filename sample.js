const fs=require("fs")
// const express=require("express")
// const bodyparser=require("body-parser")
// const app=express()


// console.log("hello world")
// //callbacks and functions
// function sample(a,b,callback){
//     ans=a+b
//     callback(ans)
// }
// function sample2(data){
//     console.log(data)
// }
// sample(10,20,sample2)
// //loops
// for(let i=20;i<=25;i++){
//     console.log(i)
// }
// //async functions settimeout and readfile
// setTimeout(function(){
//     fs.readFile("data.txt","utf-8",function(err,data){
//         console.log(data)
//     })
//     console.log("printing inside from the settimeout")
// },5000)
// console.log("printing after the settimeout")

// // creating your own async function but at the core it will use settime out and readfile async functions
// // the promise and async await are syntatical sugars used to create on top of this to create our own async functions

// function promising(){
//     return new Promise(function(resolve){
//         setTimeout(function(){
//             resolve("data from the promise")
//         },4000)
//     })
// }
// function calling(data){
//     console.log(data)
// }
// promising().then(calling)

// //async await
// console.log("inbetween promise and async await")
// async function main(){
//     const ans=await promising()
//     console.log(ans)
// }
// main()
// let count=0
// function reqcount(req,res,next){
//     count+=1
//     console.log(count)
//     next()
// }
// const port=3000
// app.use(bodyparser.json())
// app.use(reqcount)
// app.get("/route1",function(req,res){
//     res.send("hello world")
// })
// app.post("/route2",function(req,res){
//     body=req.body
//     console.log(req.headers["authorization"])
//     res.send(body)
// })
// app.listen(port,function(){
//     console.log("listening to port 3000")
// })


function checking(){
    console.log("above promise")
    return new Promise(function(resolve,reject){
        console.log("above settimeout")
        fs.readFile("data2.txt","utf-8",function(err,data){
            if (err){
                return reject(err)
            }
            resolve(data)
        })
        console.log("after promise")
    })
    
}
console.log("after checking")
function print(data){
    console.log(data)
}
console.log("before chaining")
checking().then(print).catch(function(){
    console.log("error occured")
})
console.log("after chaining")


// async function main(){
//     const response=await checking()
//     console.log("after this wont be executed")
//     console.log(response)
// }
// main()