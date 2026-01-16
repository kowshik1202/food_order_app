const restaurantModel = require("../models/restaurantModel");

// CREATE
const createRestaurant = async (req, res) => {
    try {
        const { title, imageUrl, logoUrl, code, time, pickup, delivery, isOpen, rating, ratingCount, coords } = req.body;

        if (!title) {
            return res.status(400).send({
                status: false,
                message: "Title Required"
            });
        }

        const restaurant = await restaurantModel.create({
            title, imageUrl, logoUrl, code, time, pickup, delivery, isOpen, rating, ratingCount, coords
        });

        res.status(201).send({
            status: true,
            message: "Restaurant created successfully",
            restaurant
        });

    } catch (error) {
        console.error("Create Restaurant Error:", error);
        res.status(500).send({ status: false, message: "Internal Server Error" });
    }
};

// UPDATE
const updateRestaurant = async (req, res) => {
    try {
        const { id } = req.params;
        const updateData = req.body;

        const restaurant = await restaurantModel.findByIdAndUpdate(
            id,
            updateData,
            { new: true }
        );

        if (!restaurant) {
            return res.status(404).send({
                status: false,
                message: "Restaurant not found"
            });
        }

        res.status(200).send({
            status: true,
            message: "Restaurant updated",
            restaurant
        });

    } catch (error) {
        console.error("Update Restaurant Error:", error);
        res.status(500).send({ status: false, message: "Internal Server Error" });
    }
};

// DELETE
const deleteRestaurant = async (req, res) => {
    try {
        const { id } = req.params;

        const restaurant = await restaurantModel.findByIdAndDelete(id);

        if (!restaurant) {
            return res.status(404).send({
                status: false,
                message: "Restaurant not found"
            });
        }

        res.status(200).send({
            status: true,
            message: "Restaurant deleted"
        });

    } catch (error) {
        console.error("Delete Restaurant Error:", error);
        res.status(500).send({ status: false, message: "Internal Server Error" });
    }
};

// GET ALL
const getAllRestaurants = async (req, res) => {
    try {
        const restaurants = await restaurantModel.find();

        res.status(200).send({
            status: true,
            restaurants
        });

    } catch (error) {
        console.error("Get All Restaurants Error:", error);
        res.status(500).send({ status: false, message: "Internal Server Error" });
    }
};

// GET BY ID
const getRestaurant = async (req, res) => {
    try {
        const { id } = req.params;

        const restaurant = await restaurantModel.findById(id);

        if (!restaurant) {
            return res.status(404).send({
                status: false,
                message: "Restaurant not found"
            });
        }

        res.status(200).send({
            status: true,
            restaurant
        });

    } catch (error) {
        console.error("Get Restaurant Error:", error);
        res.status(500).send({ status: false, message: "Internal Server Error" });
    }
};

module.exports = {
    createRestaurant,
    updateRestaurant,
    deleteRestaurant,
    getAllRestaurants,
    getRestaurant
};
