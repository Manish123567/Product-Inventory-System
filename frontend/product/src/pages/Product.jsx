


import { useEffect, useState } from "react";
import {
  getProducts,
  createProduct,
  deleteProduct,
  getCategories
} from "../services/productApi";

import ProductForm from "../components/ProductForm";
import ProductTable from "../components/ProductTable";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import Pagination from "../components/Pagination";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCats, setSelectedCats] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  // 🔹 Fetch categories ONCE
  useEffect(() => {
    getCategories().then((res) => setCategories(res.data));
  }, []);

  // 🔹 Fetch products when filters change
  useEffect(() => {
    fetchProducts();
  }, [page, search, selectedCats]);

  const fetchProducts = async () => {
    setLoading(true);
    const res = await getProducts({
      page,
      search,
      categories: selectedCats
    });
    setProducts(res.data.products);
    setTotalPages(res.data.totalPages);
    setLoading(false);
  };

  // 🔹 Add product
  const handleAddProduct = async (data) => {
    await createProduct(data);
    fetchProducts(); 
  };

  // 🔹 Delete product
  const handleDelete = async (id) => {
    if (confirm("Delete this product?")) {
      await deleteProduct(id);
      fetchProducts();
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <ProductForm
        categories={categories}
        onSubmit={handleAddProduct}
      />

      <SearchBar value={search} onChange={setSearch} />

      <CategoryFilter
        categories={categories}
        selected={selectedCats}
        onChange={(id) =>
          setSelectedCats((prev) =>
            prev.includes(id)
              ? prev.filter((c) => c !== id)
              : [...prev, id]
          )
        }
      />

      {loading ? (
        <p className="text-center mt-4">Loading...</p>
      ) : (
        <ProductTable
          products={products}
          onDelete={handleDelete}
        />
      )}

      <Pagination
        totalPages={totalPages}
        page={page}
        setPage={setPage}
      />
    </div>
  );
}
