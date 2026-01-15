import express from 'express';

const app = express();
const PORT = 8080;


app.listen(PORT,()=>{
    console.log(`Server Running on Port ${PORT}`);
});

app.get("/",(req,res)=>{
    res.send("Welcome to My PortFolio Page");
});

app.get("/home",(req,res)=>{
    res.send("This is my HomePage");
})

