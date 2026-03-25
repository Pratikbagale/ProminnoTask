
const express = require("express");
const router = express.Router();
const {createSeller, getSellers} = require("../controllers/adminController");
const {verifyToken} = require("../middleware/authMiddleware");
const {isAdmin} = require("../middleware/roleMiddleware");

router.post("/create-seller", verifyToken, isAdmin, createSeller);
router.get("/sellers", verifyToken, isAdmin, getSellers);

module.exports = router;