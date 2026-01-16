const express =require('express')
const dotenv = require('dotenv')
const cors =require('cors')
const configDb =require("./config/configDb")
dotenv.config()
const app = express()
configDb()
//middleware
app.use(cors());
app.use(express.json());
 
app.use("/test",require("./routes/testRoutes"))
app.use("/user",require("./routes/userRoutes"))
app.use("/restaurant",require("./routes/restaurantRoutes"))
app.use("/category",require("./routes/categoryRoutes"))
app.use("/food",require("./routes/foodRoutes"))
app.use("/order",require("./routes/orderRoutes"))
app.listen(process.env.PORT,() =>{
    console.log(`server is running on port ${process.env.PORT}`)

})