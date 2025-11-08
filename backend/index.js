const express=require("express");
const cors=require("cors");
const app=express();
const port=8000;

app.use(cors())
//middlewares
app.use(express.json());
app.use(express.urlencoded({extended:true}));

//routes
app.get("/",(req,res)=>{
    res.json({message:"This is home page"});
})

app.post("/data",(req,res)=>{
    const rdata=req.body;
    console.log("Data from frontend",rdata);
    res.json({message:"Data receive successfully",data:rdata});
})

app.listen(port,()=>{console.log(`Server is runnning on the port ${port}`)});