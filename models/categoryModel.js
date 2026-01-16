const mongoose = require ("mongoose")



const categoryModel = new mongoose.Schema({
    title :{
    type : String,
    required : [true,"Title field Required"]
    },
    imageUrl :{
        type : String,
        default : "https://www.shutterstock.com/image-vector/category-symbols-featuring-square-grids-600nw-2614452525.jpg"
    }
},{timestamps : true})


module.exports = mongoose.model("Category",categoryModel)