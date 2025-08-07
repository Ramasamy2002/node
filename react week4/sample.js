const express = require('express');
const cors = require('cors');
const app = express();

// Enable CORS for all routes
app.use(cors());

app.get('/sum', (req, res) => {
    const a = parseInt(req.query.a);
    const b = parseInt(req.query.b);
    res.json({ result: a + b });
});
app.get("/interest",function(req,res){
    const a=parseInt(req.query.amt)
    const b=parseInt(req.query.time)
    res.json({si:(a*2/100)*b})
    
})

app.listen(3000, () => {
    console.log("Server running 3000");
});
