"use client";

import { UserContext } from "@/store/CartContext";
import { currencyFormatter } from "@/util/formatting";
import Image from "next/image";
import Link from "next/link";
import { useContext } from "react";

export default function ProductCard({ product }) {
  const { dispatchCart } = useContext(UserContext);

  function handleAddToCart(product) {
    dispatchCart({ type: "ADD_TO_CART", payload: product });
  }

  return (
    <div className="bg-white w-full px-2 py-4 rounded-lg mb-20 text-cyan-900 relative">
      <div className="w-1/2 block mx-auto my-0">
        <Image src={product.image} alt="nokia" />
      </div>

      <div className="my-2 font-bold">
        
          <h3>{product.name}</h3>
       
      </div>
      <div className="flex justify-between bg-white mb-2">
        <p className="font-bold">
          {currencyFormatter.format(product.price)}
          <span className="px-1">تومان</span>
        </p>
        <i
          onClick={() => handleAddToCart(product)}
          className="bi bi-plus-circle-fill text-2xl text-emerald-800 hover:text-amber-600 transition duration-200 ease cursor-pointer"
        ></i>
      </div>
      <Link className="absolute top-0 right-0 bottom-0 left-0" href={`/products/${product.id}`} key={product.id}> </Link>
    </div>
  );
}
