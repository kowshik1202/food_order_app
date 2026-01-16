const mongoose =require("mongoose")

const foodModel =new mongoose.Schema({
    title :{
        type : String,
        required :[true,"TITLE REQUIRED"]
    },
    description :{
        type : String,
        required :[true,"DESCRIPTION REQUIRED"]
    },
    price :{
        type : Number,
        required :[true,"PRICE REQUIRED"]
    },
    foodTags :{
        type : [String]
        
    },
    imageUrl :{
        type : String,
        default :""
    },
    categoryId :{
        type :mongoose.Schema.Types.ObjectId,
        ref :" Category"
    },
    code : {
        type : String
    },
    isAvailable :{
        type : Boolean,
        deafult : true
    },
    restaurantId :{
        type : mongoose.Schema.Types.ObjectId,
        ref : "Restaurant"
    },
    rating :{
        type : Number,
        default : 5,
        min :0,
        max : 5

    }


},{timestamps : true})

module.exports = mongoose.model("Food",foodModel)