const express = require('express');     // commonJs, import express
// import express from "express";       // its another way to import express, ModuleJS 
require("dotenv").config();             // require .emv file

const app = express();      // its start express, app have many things now, app will have all the powers of express
const port = 3000;          // its port on which it will listen, variable of port


// Simple GET Request, Callback function
app.get('/', (req, res) => {
  res.send('Hello World!');
});

// another GET Request
app.get("/twitter", (req, res)=>{
    res.send("Twitter has be accessed");
});

// another GET Request
app.get("/login", (req, res)=>{
    res.send("<h1>See this is headind</h1>")

})

// its listen on port,
// That's it. process.env now has the keys and values you defined in your .env file.
app.listen(port, () => {
  console.log(`Example app listening on port ${process.env.port}`);
});