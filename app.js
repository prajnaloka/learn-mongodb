const express = require('express');
const app = express();

const usermodel = require('./usermodel')

app.get("/", (req, res)=> {
    res.send("Hello World!");
});

app.get('/create', async (req, res)=>{
    let createduser = await usermodel.create({
        name: "pragya",
        username: "prajnaloka",
        email: "pxkbide@gmail.com"
    });
    res.send(createduser);
})

app.listen(3000)