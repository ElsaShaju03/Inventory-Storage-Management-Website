import express from "express";
import {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  increaseQuantity,
  addStock,
  decreaseQuantity,
  checkLowStock,
} from "../controllers/productController.js";

const router = express.Router();

// Routes
router.post("/", createProduct);
router.get("/", getProducts);
router.get("/:id", getProductById);
router.put("/:id", updateProduct);
router.delete("/:id", deleteProduct);

// New routes for quantity update
router.put("/:id/increase", increaseQuantity);
router.put("/:id/add-stock", addStock);
router.put("/:id/decrease", decreaseQuantity);

// Low stock check
router.post("/low-stock", checkLowStock);

export default router;