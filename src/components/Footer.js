"use client";

import { UserContext } from "@/store/CartContext";
import UserProgressContext from "@/store/UserProgressContext";
import { currencyFormatter } from "@/util/formatting";
import Link from "next/link";
import { useContext } from "react";

export default function Footer() {
  const { basket } = useContext(UserContext);
  const userProgressCtx = useContext(UserProgressContext);

  function handleShowCart() {
    userProgressCtx.showCart();
  }

  return (
    <footer className="fixed bottom-0 left-0 w-full z-10 bg-emerald-800 flex justify-between gap-12 px-5 text-white pb-2">
      <ul className="flex w-1/2 sm:justify-end sm:gap-4 justify-between">
        <li className="py-2 lg:w-20">
          <Link
            href={"/"}
            className="flex flex-col justify-center items-center"
          >
            <i className="bi bi-house-fill text-xl"></i>
            <p className="text-xs font-bold">خانه</p>
          </Link>
        </li>

        <li className="py-2 lg:w-20">
          <Link
            href={"/category"}
            className="flex flex-col justify-center items-center"
          >
            <i className="bi bi-grid text-xl"></i>
            <p className="text-xs font-bold">دسته‌بندی</p>
          </Link>
        </li>
      </ul>

      <div className="">
        <button onClick={handleShowCart}>
          <div className="bg-amber-600 px-5 py-4 rounded-full flex justify-center items-center absolute left-1/2 bottom-4 transform translate-x-[-50%] cursor-pointer">
            <i className="bi bi-bag text-white text-xl"></i>
            <>
              {basket.cart.length >= 1 && (
                <div className="bg-white text-black w-5 h-5 text-xs flex justify-center items-center rounded-full absolute -bottom-2.5">
                  {currencyFormatter.format(basket.cart.length)}
                </div>
              )}
            </>
          </div>
        </button>
      </div>

      <ul className="flex w-1/2 sm:justify-start sm:gap-4 justify-between">
        <li className="py-2 lg:w-20">
          <Link
            href={"/orders"}
            className="flex flex-col justify-center items-center"
          >
            <i className="bi bi-box2 text-xl"></i>
            <p className="text-xs font-bold">سفارشات</p>
          </Link>
        </li>

        <li className="py-2 b lg:w-20">
          <Link
            href={"/contact"}
            className="flex flex-col justify-center items-center"
          >
            <i className="bi bi-telephone text-xl"></i>
            <p className="text-xs font-bold">پشتیبانی</p>
          </Link>
        </li>
      </ul>
    </footer>
  );
}
