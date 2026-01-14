import Product from "../models/product.model.js";

export const createProduct = async (req, res, next) => {
  try {
    const { name, description, quantity, categories } = req.body;

    if (!name || quantity === undefined) {
      return res.status(400).json({ message: "Name and quantity required" });
    }

    const exists = await Product.findOne({ name });
    if (exists) {
      return res.status(409).json({ message: "Product already exists" });
    }

    const product = await Product.create({
      name,
      description,
      quantity,
      categories
    });

    res.status(201).json(product);
  } catch (err) {
    next(err);
  }
};

export const getProducts = async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 5,
      search = "",
      categories
    } = req.query;

    const query = {
      name: { $regex: search, $options: "i" }
    };

    // OR logic for categories
    if (categories) {
      query.categories = { $in: categories.split(",") };
    }

    const products = await Product.find(query)
      .populate("categories")
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const total = await Product.countDocuments(query);

    res.json({
      products,
      totalPages: Math.ceil(total / limit),
      currentPage: Number(page)
    });
  } catch (err) {
    next(err);
  }
};

export const deleteProduct = async (req, res, next) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Product deleted successfully" });
  } catch (err) {
    next(err);
  }
};
