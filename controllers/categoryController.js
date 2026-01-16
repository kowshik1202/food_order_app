const categoryModel = require("../models/categoryModel");

/* ================= CREATE CATEGORY ================= */
const createCategory = async (req, res) => {
  try {
    const { title, imageUrl } = req.body;

    if (!title) {
      return res.status(400).send({
        status: false,
        message: "TITLE REQUIRED",
      });
    }

    const existingCategory = await categoryModel.findOne({ title });
    if (existingCategory) {
      return res.status(400).send({
        status: false,
        message: "CATEGORY ALREADY EXISTS",
      });
    }

    const category = await categoryModel.create({ title, imageUrl });

    res.status(201).send({
      status: true,
      message: "Category created successfully",
      category,
    });
  } catch (error) {
    console.error("Error in create category API", error);
    res.status(500).send({
      status: false,
      message: "ERROR in create category API",
    });
  }
};

/* ================= UPDATE CATEGORY ================= */


const updateCategory = async (req, res) => {
  try {
    const { id } = req.params;          // ✅ FROM URL
    const { title, imageUrl } = req.body;

    if (!id || !title) {
      return res.status(400).send({
        status: false,
        message: "ID and TITLE are required"
      });
    }

    const category = await categoryModel.findById(id);

    if (!category) {
      return res.status(404).send({
        status: false,
        message: "Category does not exist"
      });
    }

    category.title = title;
    if (imageUrl) category.imageUrl = imageUrl;

    await category.save();   // ✅ YOU MISSED ()

    res.status(200).send({
      status: true,
      message: "Category updated successfully",
      category
    });

  } catch (error) {
    console.error("Error in update category API", error);
    res.status(500).send({
      status: false,
      message: "ERROR in update category API"
    });
  }
};


/* ================= DELETE CATEGORY ================= */
const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).send({
        status: false,
        message: "ID REQUIRED",
      });
    }

    const category = await categoryModel.findById(id);
    if (!category) {
      return res.status(404).send({
        status: false,
        message: "CATEGORY DOES NOT EXIST",
      });
    }

    await categoryModel.findByIdAndDelete(id);

    res.status(200).send({
      status: true,
      message: "Category deleted successfully",
    });
  } catch (error) {
    console.error("Error in delete category API", error);
    res.status(500).send({
      status: false,
      message: "ERROR in delete category API",
    });
  }
};

/* ================= GET ALL CATEGORIES ================= */
const getAllCategories = async (req, res) => {
  try {
    const categories = await categoryModel.find({});

    if (categories.length === 0) {
      return res.status(200).send({
        status: true,
        message: "No categories found",
        categories: [],
      });
    }

    res.status(200).send({
      status: true,
      message: "Categories fetched successfully",
      categories,
    });
  } catch (error) {
    console.error("Error in getAllCategories API", error);
    res.status(500).send({
      status: false,
      message: "ERROR in getAllCategories API",
    });
  }
};

module.exports = {
  createCategory,
  updateCategory,
  deleteCategory,
  getAllCategories,
};
