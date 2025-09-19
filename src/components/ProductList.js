"use client";

import { UserContext } from "@/store/CartContext";
import { currencyFormatter } from "@/util/formatting";
import Image from "next/image";
import Link from "next/link";
import { useContext } from "react";

export default function ProductList() {
  const { sabadContex, dispatchCart } = useContext(UserContext);

  function handleAddToCart(product) {
    dispatchCart({ type: "ADD_TO_CART", payload: product });
  }

  return (
    <section className="my-10 text-cyan-900">
      <h4 className="font-bold text-center text-xl mb-4">محصولات</h4>

      <article className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 ">
        {sabadContex.products.map((pro) => (
          <div
            key={pro.id}
            className="bg-white w-full px-2 py-4 rounded-lg mb-20 relative"
          >
            <div className="w-1/2 block mx-auto my-0">
              <Image src={pro.image} alt="nokia" />
            </div>

            <div className="mt-4 font-bold">
              <h3>{pro.name}</h3>
            </div>
            <div className="flex justify-between bg-white my-2">
              <p className="font-bold">
                {currencyFormatter.format(pro.price)}
                <span className="px-1">تومان</span>
              </p>
              <i
                onClick={() => handleAddToCart(pro)}
                className="bi bi-plus-circle-fill text-2xl text-emerald-800 hover:text-amber-600 transition duration-200 ease cursor-pointer"
              ></i>
            </div>
            <Link
              className="absolute top-0 right-0 bottom-0 left-0"
              href={`/products/${pro.id}`}
            >
              {" "}
            </Link>
          </div>
        ))}
      </article>
    </section>
  );
}
