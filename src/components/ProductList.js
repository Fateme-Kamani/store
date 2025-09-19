"use client";

import { UserContext } from "@/store/CartContext";
import { useContext } from "react";
import ProductCard from "./ProductCard";

export default function ProductList() {
  const { sabadContex } = useContext(UserContext);

  return (
    <section className="my-10 text-cyan-900">
      <h4 className="font-bold text-center text-xl mb-4">محصولات</h4>

      <article className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 ">
        {sabadContex.products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </article>
    </section>
  );
}
