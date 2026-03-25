
const express = require("express");
const router = express.Router();
const upload = require("../middleware/multer");
const {verifyToken} = require("../middleware/authMiddleware");
const {isSeller} = require("../middleware/roleMiddleware");

const {
    addProduct,
    getProducts,
    updateProduct,
    deleteProduct,
    generateProductPDF
}= require("../controllers/productController");

router.post("/", verifyToken, isSeller, upload.single("image"), addProduct);
router.get("/", verifyToken, isSeller, getProducts);
router.get("/:id/pdf",verifyToken,isSeller,generateProductPDF);
router.put("/:id", verifyToken, isSeller, updateProduct);
router.delete("/:id", verifyToken, isSeller, deleteProduct);

module.exports = router;