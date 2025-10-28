import React from "react";
import { products } from "../constants/constants";
import ProductCard from "../components/ProductCard";
const PopularProducts = () => {
  return (
    <section id="products" className="mt-5">
      <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold md:font-bold">
        Our <span className="text-coral-red">Popular </span>Products
      </h1>
      <p className="text-slate-gray font-sm w-full md:w-2/3 lg:w-1/2 tracking-wider mt-5">
        Experience top-notch quality and style with our sought-after selections.
        Discover a world of comfort, design and value
      </p>

      <div className="mt-10 md:mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {products.map((p) => {
          return <ProductCard key={p.name} product={p} />;
        })}
      </div>
    </section>
  );
};

export default PopularProducts;
