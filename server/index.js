import express from "express"
import sequelize from "./config/db.js"
import cors from "cors"
import car from "./models/car.js"
import carRoutes from './routes/car.js'
import userRoutes from './routes/user.js'
import rentalRoutes from './routes/rental.js'



const app=express()
app.use(cors())
app.use(express.json())
app.use("/api/cars",carRoutes)
app.use("/api/users",userRoutes)
app.use("/api/rental",rentalRoutes)


const port=process.env.PORT
await sequelize.authenticate()
await sequelize.sync({alter:true})

app.listen(port,()=>{console.log("server running")})
