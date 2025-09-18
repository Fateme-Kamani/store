"use client";

import Image from "next/image";
import { currencyFormatter } from "../util/formatting";
import { useContext } from "react";
import { UserContext } from "@/store/CartContext";

export default function ProductSelf({ product }) {
  const { dispatchCart } = useContext(UserContext);

  function handleClick(product) {
    dispatchCart({ type: "ADD_TO_CART", payload: product });
  }
  const productItem = product[0];
  return (
    <section>
      <div className="flex justify-center items-center bg-white rounded-lg">
        <Image
          src={productItem.image}
          width={300}
          height={300}
          alt={productItem.name}
        />
      </div>

      <div className="bg-white mt-4 rounded-lg px-3 py-4">
        <div className="flex flex-col justify-between md:flex-row md:items-center my-3 lg:my-0">
          <div>
            <h2 className="my-2">{productItem.title}</h2>
            <h3 className="text-xl font-bold mb-2">{productItem.name}</h3>
            <p className="mb-2">
              {currencyFormatter.format(productItem.price)}
              <span className="ms-1">تومان</span>
            </p>
          </div>
          <button
            onClick={() => handleClick(productItem)}
            className="bg-amber-600 text-white rounded-lg p-2 cursor-pointer hover:bg-amber-700 transition duration-500 ease"
          >
            افزودن به سبد خرید
          </button>
        </div>

        <h4 className="font-bold text-base mb-4">مشخصات محصول</h4>
        <p>{productItem.description}</p>
      </div>
    </section>
  );
}
