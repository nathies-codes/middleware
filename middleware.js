const { clear } = require("console");
const express = require("express");

const app = express();

const port = 3000;

app.get("/health-check", function(req, res) {

    const username = req.headers.username;
    const password = req.headers.password;

    const kidneyID = req.query.kidneyID;

    if (!(username === "nathies" && password === "password15")) {
        return res.status(401).send("Unauthorized Access");
    } 

    if (!(kidneyID === '1' || kidneyID === '2')) {
        return res.status(400).json ({
            "msg": "Invalid Kideneys input"
            })
        } else {
            return res.status(200).json({
                "greetings": "Hi Nathies! Welcome to Health Check",
                "msg": "You are a human with either 1 or 2 kidney(s)"
    })
        }
})

    

app.listen((port),() => {
    console.log(`The server is running as http://localhost:${port}`);
});
