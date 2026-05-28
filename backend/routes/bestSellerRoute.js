import express from "express";

import {
  getBestSellers,
  updateBestSellers,
} from "../controllers/bestSellerController.js";

const router = express.Router();

router.get("/", getBestSellers);
router.put("/", updateBestSellers);

export default router;
