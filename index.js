require('dotenv').config();

const express = require("express");
const app = express();
const port=4000;


app.get("/",(req,res)=>{
  res.send("hi sabeel")
})

app.get("/youtube",(req,res)=>{
  res.send("<h1>Chai with code</h1>")
})

app.get("/twitter",(req,res)=>{
  res.send("im using twitter")
})
app.listen(process.env.PORT,()=>{
  console.log(`server is running on port ${port}`);
})