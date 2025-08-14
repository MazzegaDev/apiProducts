import productController from "../controllers/productController.js";
import express from "express";

const router = express.Router();
let productCTRL = new productController();

router.get("/", productCTRL.list);
router.post("/", productCTRL.newProduct);
router.delete("/:id", productCTRL.delete);

export default router;
