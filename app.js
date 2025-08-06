const express = require('express');
const server = express();


server.use(express.static('public'))
server.use(express.json())
server.use(express.urlencoded({extended: true}));

server.get('/submit',(req,res) => {
    console.log(req.query)
    res.json("Data Received")
})

server.post('/submit', (req, res) => {
    console.log(req.body)
    res.send("File data received")
})

server.listen(8080, () => {
    console.log("server is running")
} )