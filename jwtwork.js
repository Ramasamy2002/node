console.log("hi there above settimeout")
const x=setTimeout(function(){
    console.log("from inside the settimeout")
},5000)
console.log(x)
console.log("after the settimeout")