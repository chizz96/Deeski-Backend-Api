const express = require("express")
require("dotenv").config()
const sequelize = require("./databased/database")

const productRoute = require("./router/productRoutes")
const cartItemRoute = require("./router/cartitemRoutes")

const app = express()

const PORT = process.env.PORT || 200;

app.use(express.json());

app.use(productRoute);
app.use(cartItemRoute);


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
