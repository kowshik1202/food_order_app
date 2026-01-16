const foodModel = require("../models/foodModel");

/* ================= CREATE FOOD ================= */
const createFood = async (req, res) => {
  try {
    const {
      title,
      description,
      price,
      foodTags,
      imageUrl,
      categoryId,
      code,
      isAvailable,
      restaurantId,
      rating,
    } = req.body;

    if (!title || !description || !price) {
      return res.status(400).send({
        status: false,
        message: "Title, Description and Price are required",
      });
    }

    const food = await foodModel.create({
      title,
      description,
      price,
      foodTags,
      imageUrl,
      categoryId,
      code,
      isAvailable,
      restaurantId,
      rating,
    });

    res.status(201).send({
      status: true,
      message: "Food Item Created Successfully",
      food,
    });
  } catch (error) {
    res.status(500).send({
      status: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

/* ================= UPDATE FOOD ================= */
const updateFood = async (req, res) => {
  try {
    const {
      id,
      title,
      description,
      price,
      foodTags,
      imageUrl,
      categoryId,
      code,
      isAvailable,
      restaurantId,
      rating,
    } = req.body;

    if (!id) {
      return res.status(400).send({
        status: false,
        message: "Food ID is required",
      });
    }

    const existingFood = await foodModel.findById(id);
    if (!existingFood) {
      return res.status(404).send({
        status: false,
        message: "Food Item Not Found",
      });
    }

    Object.assign(existingFood, {
      title,
      description,
      price,
      foodTags,
      imageUrl,
      categoryId,
      code,
      isAvailable,
      restaurantId,
      rating,
    });

    const updatedFood = await existingFood.save();

    res.status(200).send({
      status: true,
      message: "Food Item Updated Successfully",
      food: updatedFood,
    });
  } catch (error) {
    res.status(500).send({
      status: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};



const deleteFood = async(req,res)=>{
    try{
        const id = req.query.id
        if(!id){
            return res.status(400).send({
                status : false,
                message : "Id Required"
            })
        }
        const existingFood = await foodModel.findById(id)
        if(!existingFood){
            return res.status(400).send({
                status : false,
                message : "FOOD ITEM NOT FOUND"
            })
        }
        await foodModel.findByIdAndDelete(id)
        res.status(200).send({
            status : true,
            message : "Food Item Deleted Successfully",

        })

    }catch(error){
        res.status(500).send({
            status : false,
            message : "Internal server Error"
        })
    }
}
const getFood = async (req,res)=>{
    try{
        const id = req.query.id
        const foodItem =await foodModel.findById(id)
        if(!foodItem){
            return res.status(200).send({
                status : true,
                message :"No food item found"
            })
        }
        res.status(200).send({
            status : true,
            foods : foodItem
        })

    }catch(error){
        console.error("Error",error)
        res.status(500).send({
            status : false,
            message : "Internal Server Error"
        })
    }
}






const getFoodsByRestaurant = async (req,res)=>{
    try{
        const id = req.query.id
        const foodItems =await foodModel.find({restaurantId :id})
        if(!foodItems){
            return res.status(200).send({
                status : true,
                message :"No food item found"
            })
        }
        res.status(200).send({
            status : true,
            foods : foodItems
        })


    }catch(error){
        console.error("Error",error)
        res.status(500).send({
            status : false,
            message : "Internal Server Error"
        })
    }
}






const getFoodByCategory = async (req,res)=>{
    try{
        const id = req.query.id
        const foodItems =await foodModel.find({categoryId :id})
        if(!foodItems){
            return res.status(200).send({
                status : true,
                message :"No food item found"
            })
        }
        res.status(200).send({
            status : true,
            foods : foodItems
        })


    }catch(error){
        console.error("Error",error)
        res.status(500).send({
            status : false,
            message : "Internal Server Error"
        })
    }
}






const getAllFoods = async (req,res)=>{
    try{
        const foodItems = await foodModel.find({})
        if(!foodItems){
            return res.status(200).send({
                status : true,
                message : " NO FOOD ITEMS FOUND"
            })
        }
        res.status(200).send({
            status : true,
            foods : foodItems
        })

    }catch(error){
        console.error("Error",error)
        res.status(500).send({
            status : false,
            message : "Internal Server Error"
        })
    }
}

module.exports = { createFood, updateFood,deleteFood,getFood,getAllFoods,getFoodsByRestaurant,getFoodByCategory};
