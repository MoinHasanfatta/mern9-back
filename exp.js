const express = require('express')
const server = express()

const PORT = 3003

server.use(express.json()) // middleware

server.get("/",(req,res)=>{
    res.send(req.body)
    console.log(req.body)
})

server.get("/user/:id",(req,res)=>{
    res.send(req.params.id)
})

server.listen(PORT,()=>{
    console.log("welcome to express js")
})