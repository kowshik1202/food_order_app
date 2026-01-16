const mongoose =require("mongoose")
const configDb = async()=> {
    try{
        await mongoose.connect(process.env.MONGO_DB);
        console.log("Connected to DB",mongoose.connection.host)

    }catch(error){
        console.error("Error while connecting to DB",error)

    }
}
module.exports = configDb