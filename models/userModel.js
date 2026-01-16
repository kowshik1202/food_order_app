const mongoose = require('mongoose')

const userSchema =new mongoose.Schema({
    userName: {
        type:String,
        required : [true,"username required"]
    },
    email:{
        type:String,
        required :[true,"EMAIL REQUIRED"]
    },
    password:{
        type:String,
        required :[true,"password is required"]
    },
    address:{
        type:String,
        required:[true,"address is required"]
    },
    phone:{
        type:String,
        required:[true,"mobile number/phone is required"]
    },
    answer:{
        type :String,
        required:[true,"Answer required"]
    },
    userType:{
        type:String,
        default: "user",
        enum:["admin","user","driver","vendor"]
        
    },
    profile:{
        type:String,
        default :"https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_640.png"
    }
})
module.exports = mongoose.model("User",userSchema);