import categoryModel from "../models/categoryModel.js";
// import { cloudinary, deleteCloudinaryImage } from "../config/cloudinary.js";
import fs from "fs";

// Helper function to clean up temporary files
// const cleanupTempFile = (filePath) => { ... }
// Lorem ipsum dolor, sit amet consectetur adipisicing elit. Facilis, minima. Nulla ratione quas dicta provident sed excepturi accusamus facere iste rem maxime rerum qui, dolore repudiandae quidem delectus cupiditate expedita.
// Create category
const createCategory = async (req, res) => {
  try {
    const { name, description } = req.body;

    // Check if category already exists
    const existingCategory = await categoryModel.findOne({
      name: { $regex: new RegExp(`^${name}$`, "i") },
    });

    if (existingCategory) {
      return res.status(400).json({
        success: false,
        message: "Category already exists",
      });
    }

    let imageUrl = "";

    // Upload image to database as base64 if provided
    if (req.file) {
      try {
        const b64 = Buffer.from(req.file.buffer).toString("base64");
        let mimetype = req.file.mimetype;
        imageUrl = `data:${mimetype};base64,${b64}`;
      } catch (uploadError) {
        return res.status(400).json({
          success: false,
          message: "Failed to process image",
        });
      }
    } else {
      return res.status(400).json({
        success: false,
        message: "Category image is required",
      });
    }

    const newCategory = new categoryModel({
      name,
      image: imageUrl,
      description: description || "",
    });

    await newCategory.save();

    res.json({
      success: true,
      message: "Category created successfully",
      category: newCategory,
    });
  } catch (error) {
    console.error("Create category error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// Get all categories
const getCategories = async (req, res) => {
  try {
    const categories = await categoryModel
      .find({ isActive: true })
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      categories,
    });
  } catch (error) {
    console.error("Get categories error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// Get single category
const getCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const category = await categoryModel.findById(id);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    res.json({
      success: true,
      category,
    });
  } catch (error) {
    console.error("Get category error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// Update category
const updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, isActive } = req.body;

    const category = await categoryModel.findById(id);
    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    // Check if name is being changed and if new name already exists
    if (name && name !== category.name) {
      const existingCategory = await categoryModel.findOne({
        name: { $regex: new RegExp(`^${name}$`, "i") },
        _id: { $ne: id },
      });

      if (existingCategory) {
        return res.status(400).json({
          success: false,
          message: "Category name already exists",
        });
      }
    }

    let imageUrl = category.image;

    // Upload new image if provided
    if (req.file) {
      try {
        // Convert new file to base64
        const b64 = Buffer.from(req.file.buffer).toString("base64");
        let mimetype = req.file.mimetype;
        imageUrl = `data:${mimetype};base64,${b64}`;
      } catch (uploadError) {
        return res.status(400).json({
          success: false,
          message: "Failed to process image",
        });
      }
    }

    const updatedCategory = await categoryModel.findByIdAndUpdate(
      id,
      {
        name: name || category.name,
        image: imageUrl,
        description:
          description !== undefined ? description : category.description,
        isActive: isActive !== undefined ? isActive : category.isActive,
      },
      { new: true }
    );

    res.json({
      success: true,
      message: "Category updated successfully",
      category: updatedCategory,
    });
  } catch (error) {
    console.error("Update category error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// Delete category (soft delete)
const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;

    const category = await categoryModel.findById(id);
    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found",
      });
    }

    await categoryModel.findByIdAndUpdate(id, { isActive: false });

    res.json({
      success: true,
      message: "Category deleted successfully",
    });
  } catch (error) {
    console.error("Delete category error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

export {
  createCategory,
  getCategories,
  getCategory,
  updateCategory,
  deleteCategory,
};
