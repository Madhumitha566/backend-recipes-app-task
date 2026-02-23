import express from "express"
import recipeRoute from './routes/recipesRoute.js'
import mongoose from "mongoose"

const app=express()

mongoose.connect('mongodb://127.0.0.1:27017/recipe-crud')
.then(()=>console.log('mongodb is connected'))
.catch((err)=>console.log(err))

app.use(express.json())

app.use('/recipes',recipeRoute)

app.listen(5000,()=>{
    console.log('server is running on port 5000')
})