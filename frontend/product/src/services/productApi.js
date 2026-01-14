import api from "./api";

// GET PRODUCTS (pagination + search + filter)
export const getProducts = ({ page, search, categories }) => {
  return api.get("/products", {
    params: {
      page,
      search,
      categories: categories.join(",")
    }
  });
};

// CREATE PRODUCT
export const createProduct = (data) => {
  return api.post("/products", data);
};

// DELETE PRODUCT
export const deleteProduct = (id) => {
  return api.delete(`/products/${id}`);
};

// GET CATEGORIES
export const getCategories = () => {
  return api.get("/categories");
};
