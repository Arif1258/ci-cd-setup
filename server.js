import express from "express";
const app =express();
import sum from "./sum.js";

const PORT =8000;

app.listen(PORT,()=>{
    console.log(`app is listening on port ${PORT}`);
})

app.get("/home",async(req,res)=>{
    res.json({
        msg:"i am root"
    })

});

app.get("/getSum/:a/:b",async(req,res)=>{
    const {a,b}=req.params;
    res.json({
        ans:sum(parseInt(a),parseInt(b))
    })
})