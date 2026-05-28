import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";

import categoryRoute from "./routes/categoryRoute.js";
import productRoute from "./routes/productRoute.js";
import orderRoute from "./routes/orderRoute.js";
import expenseRoute from "./routes/expenseRoute.js";
import adminRoute from "./routes/adminRoute.js";
import settingsRoute from "./routes/settingsRoute.js";
import bestSellerRoute from "./routes/bestSellerRoute.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(express.json());
app.use(cors());
app.use("/uploads", express.static("uploads"));

connectDB();

app.get("/", (req, res) => {
  res.send("API Working");
});
app.use("/api/category", categoryRoute);
app.use("/api/product", productRoute);
app.use("/api/order", orderRoute);
app.use("/api/expense", expenseRoute);
app.use("/api/admin", adminRoute);
app.use("/api/settings", settingsRoute);
app.use("/api/bestSeller", bestSellerRoute);

app.listen(port, () => {
  console.log(`Server started on http://localhost:${port}`);
});
