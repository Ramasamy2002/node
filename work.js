function testing(){
    return new Promise(function(resolve){
        setTimeout(function(){
            resolve("hi there")
        },3000)
    })
}

testing().then(function(data){
    console.log(data)
})
console.log("afte main")