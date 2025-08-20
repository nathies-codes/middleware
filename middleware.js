const { clear } = require("console");
const express = require("express");

const app = express();

const port = 3000;

function UserMiddleware(req, res, next) {
    
    const username = req.headers.username;
    const password = req.headers.password;

    if(!(username === "nathies" && password === "password15")) {
        res.status(401).json({
            "msg": "Invalid Credentials"
        })
    } else {
        next();
    } 
}

function kidneyMiddleware(req, res, next) {

    const kidneyID = req.query.kidneyID;

    if (!(kidneyID === '1' || kidneyID === '2')) {
        res.status(400).json({
            "msg": "Invalid Kidney Input"
        })
    } else {
        next();
    } 
}

app.get("/health-check", UserMiddleware, kidneyMiddleware, function(req, res) {

    res.status(200).json({
         "greetings": "Hi Nathies! Welcome to Health Check",
         "msg": "You are a human with either 1 or 2 kidney(s)"
    })

})

app.listen((port),() => {
    console.log(`The server is running as http://localhost:${port}`);
});
