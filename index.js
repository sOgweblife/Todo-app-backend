import express from 'express'
import mongoose from 'mongoose'
import dotenv from 'dotenv'
import cors from 'cors'
import todoRoutes from './routes/todo.routes.js'

dotenv.config()
const app = express()
// cross origin resource sharing
app.use(cors())
app.use(express.json())
const PORT = process.env.PORT || 3000


// Todo route
app.use('/todos', todoRoutes)

async function start(){
    try{
        await mongoose.connect(process.env.MONGO_URI)

        console.log('Your database is running')

        app.listen(PORT, ()=>{
            console.log(`My Server is listening on port ${PORT}`)
        })

    }
    catch(error){
        console.log(error.message)
    }
}

start()