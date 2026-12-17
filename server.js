const express = require("express")
require("dotenv").config()
const PORT = process.env.PORT || 200;
const sequelize = require("./databased/database")

// const productRoute = require("./router/productRoutes")
// const cartItemRoute = require("./router/cartitemRoutes")

const userRouter = require("./router/userRoutes")
const userProfileRouter = require("./router/userprofileRoute")
const orderRouter = require("./router/orderRoute")
const categoryRouter = require("./router/categoryRoutes")
const subcategoryRouter = require("./router/subcategoryRoutes")
const cors = require("cors")
const morgan =require("morgan")



const app = express()

app.use(cors())
app.use(express.json());
app.use(morgan("dev"))

// app.use(productRoute);
// app.use(cartItemRoute);
app.use(orderRouter);
app.use(userRouter);
app.use(userProfileRouter);
app.use(categoryRouter);
app.use(subcategoryRouter);




const connectToDb = async()=>{
    try{
        await sequelize.authenticate()
        console.log("Database successfully connected")
    }catch(error){
        console.log("Conection failed", error.message)
    }
}
connectToDb();

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`)
});
