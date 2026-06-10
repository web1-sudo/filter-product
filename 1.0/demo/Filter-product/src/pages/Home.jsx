import { useState } from "react";

import { products } from "../data/products";

import { filterProducts } from "../utils/filterProducts";

import Filters from "../components/Filters";

import ProductList from "../components/ProductList";

export default function Home() {

  const [selectedFilters, setSelectedFilters] =
    useState({
      type: [],
      door: [],
      power: [],
      features: []
    });

  const filteredProducts = filterProducts(
    products,
    selectedFilters
  );

  return (
    <div style={{ padding: "20px" }}>

      <h1>Product Filter App</h1>

      <Filters
        selectedFilters={selectedFilters}
        setSelectedFilters={setSelectedFilters}
      />

      <ProductList products={filteredProducts} />

    </div>
  );
}