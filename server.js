import express from "express"

const server = express()

// backend -> request and response

// arrow function

server.get("/login", (req, res) => {
    
})

server.listen(4000, function() {
    console.log('Backend is running')
})