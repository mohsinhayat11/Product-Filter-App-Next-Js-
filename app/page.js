"use client";

import { useMemo, useState } from "react";

import products from "../data/product.json";

import ProductFilters from "@/components/ProductFilters";
import ProductList from "@/components/ProductList";
import Navbar from "@/components/Navbar";

const HomePage = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sortOrder, setSortOrder] = useState("default");

  const categories = [
    ...new Set(products.map((product) => product.category)),
  ];

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search
    if (search.trim()) {
      const searchTerm = search.trim().toLowerCase();

      result = result.filter((product) =>
        product.name.toLowerCase().includes(searchTerm)
      );
    }

    // Category
    if (category !== "all") {
      result = result.filter(
        (product) => product.category === category
      );
    }

    // Sort
    if (sortOrder === "price-asc") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sortOrder === "price-desc") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [search, category, sortOrder]);

  console.log("Categories:", categories);

  return (
    <>
      {/* <Navbar /> */}
    <main className="page-container">
      <section className="hero-section">
        <div>
          <p className="eyebrow">Our Collection</p>

          <h1>Discover Your Next Favorite Product</h1>

          <p className="hero-description">
            Explore our curated collection of quality products,
            thoughtfully selected for style, value, and everyday use.
          </p>
        </div>
      </section>

      <ProductFilters
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
        categories={categories}
      />

      <div className="results-header">
        <p>
          Showing <strong>{filteredProducts.length}</strong>{" "}
          {filteredProducts.length === 1 ? "product" : "products"}
        </p>
      </div>

      <ProductList products={filteredProducts} />
    </main>
    </>
  );
};

export default HomePage;