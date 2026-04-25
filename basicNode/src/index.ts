import studentRouter from './routers/students.js'
import express from 'express'
import mongoose from 'mongoose'
import cors from "cors"



const app = express()
const port = 3000
mongoose.connect('mongodb://127.0.0.1:27017/Campus').then(()=> console.log('connected!')).catch(err=> console.error("ERRRRROOOORRRRR"))
app.use(cors({
    origin :"http://localhost:5173"
}))
app.use(express.json())

app.use('/students',studentRouter)

app.listen(port,()=>{
    console.log("runing on port "+ port)
})


