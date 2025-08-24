import { Router } from "express";
import { z } from "zod";
import { storage } from "./storage";
import { contactFormSchema } from "../shared/schema.js";

const router = Router();

// Contact form submission
router.post("/api/contact", async (req, res) => {
  try {
    const data = contactFormSchema.parse(req.body);
    await storage.saveContact(data);
    res.json({ success: true, message: "Thank you for your message. We'll get back to you soon!" });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ success: false, errors: error.issues });
    }
    res.status(500).json({ success: false, message: "Failed to send message" });
  }
});

// Get products
router.get("/api/products", async (req, res) => {
  try {
    const products = await storage.getProducts();
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch products" });
  }
});

// Get single product
router.get("/api/products/:id", async (req, res) => {
  try {
    const product = await storage.getProduct(req.params.id);
    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch product" });
  }
});

export { router };