require('dotenv').config()
const express=require('express')
const cors=require('cors')
const routes=require('./Routes/routes')
require('./DbConnect/db')


const server=express()
server.use(express.json())
server.use(cors())
server.use(routes)

const PORT=3000

// server.use('/',(req,res)=>{
//     res.status(200).json("Server Listens")
// })

server.listen(PORT,()=>{
    console.log("Server Running at:",PORT)
})


