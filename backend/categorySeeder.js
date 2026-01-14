import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import Category from "./models/category.model.js";

const categories = [
  { name: "Electronics" },
  { name: "Books" },
  { name: "Clothing" },
  { name: "Furniture" }
];

const seed = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  await Category.deleteMany();
  await Category.insertMany(categories);
  console.log("Categories seeded");
  process.exit();
};

seed();
