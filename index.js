const express = require("express");
const app = express();

app.set("view engine", "ejs");

//we will only allow the login user to enter into home page
app.get('/',(req,res)=>{
    res.render('home');
})

app.listen(3000,()=>{
    console.log("server has started");
})