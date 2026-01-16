const express = require("express")
const { createFood, updateFood, deleteFood, getAllFoods, getFood, getFoodsByRestaurant, getFoodByCategory } = require("../controllers/foodController")
const router = express.Router()

router.post("/create-food",createFood)
router.post("/update-food",updateFood)
router.delete("/delete-food",deleteFood)
router.get("/getAllFoods",getAllFoods)
router.get("/getFood",getFood)
router.get("/getFoodsByRestaurant",getFoodsByRestaurant)
router.get("/getFoodByCategory",getFoodByCategory)



module.exports =router