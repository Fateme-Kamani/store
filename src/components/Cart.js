"use client";

import { useCallback, useContext } from "react";
import { UserContext } from "@/store/CartContext";
import Modal from "./Modal";
import UserProgressContext from "@/store/UserProgressContext";

export default function Cart() {
  const { basket, dispatchCart } = useContext(UserContext);
  const userProgressCtx = useContext(UserProgressContext);
  const currencyFormatter = new Intl.NumberFormat("fa-IR", {
    style: "decimal",
  });

  const totalPrice = basket.cart.reduce(
    (totalPrice, item) => totalPrice + item.qty * item.price,
    0
  );

  function handleCloseCart() {
    userProgressCtx.hideCart();
  }

  return (
    <Modal open={userProgressCtx.progress === "cart"} onClose={handleCloseCart}>
      <div className="h-full flex flex-col justify-between">
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-bold text-sm lg:text-lg">
            {currencyFormatter.format(basket.cart.length)} محصول در سبد خرید{" "}
          </h2>
          <button
            onClick={() => dispatchCart({ type: "DELETE_CART" })}
            className="text-red-700 border-1 p-2 border-red-700 rounded-lg cursor-pointer hover:bg-red-700 hover:text-white transition duration-500 ease"
          >
            حذف سبد خرید
          </button>
        </div>
        <ul className="h-3/4 overflow-auto bg-amber-50">
          {basket.cart.length !== 0 ? (
            <div>
              {basket.cart.map((cart) => (
                <div className="p-4 rounded-lg" key={cart.id}>
                  <div className="flex ">
                    <div className="w-full flex flex-col justify-between  items-start p-2">
                      <p className=" w-full">{cart.name}</p>
                      <div className="flex justify-between w-full">
                        <p className="">
                          {currencyFormatter.format(cart.price)}
                          <span className="ps-1">تومان</span>
                        </p>
                        <div className="flex items-center border-y-1 border-amber-100 rounded-full">
                          <i
                            onClick={() =>
                              dispatchCart({ type: "INCREMENT", payload: cart })
                            }
                            className="bi bi-plus bg-emerald-800 text-white rounded-full px-1 hover:bg-amber-600 transition duration-200 ease cursor-pointer"
                          ></i>
                          <p className="px-2">
                            {currencyFormatter.format(cart.qty)}
                          </p>
                          {cart.qty && cart.qty === 1 ? (
                            <i
                              onClick={() =>
                                dispatchCart({
                                  type: "DELETE_ITEM",
                                  payload: cart,
                                })
                              }
                              className="bi bi-trash bg-emerald-800 text-white rounded-full px-1 hover:bg-amber-600 transition duration-200 ease cursor-pointer"
                            ></i>
                          ) : (
                            <i
                              onClick={() =>
                                dispatchCart({
                                  type: "DECREMENT",
                                  payload: cart,
                                })
                              }
                              className="bi bi-dash bg-emerald-800 text-white rounded-full px-1 hover:bg-amber-600 transition duration-200 ease cursor-pointer"
                            ></i>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="bg-amber-200 px-4 pt-6 pb-8 text-amber-800 rounded-lg">
              سبد خرید شما خالی است
            </p>
          )}
        </ul>

        <div className="flex flex-col xl:flex-row xl:justify-between items-center mt-3">
          <p>
            <span className="pe-2">مبلغ قابل پرداخت</span>
            {currencyFormatter.format(totalPrice)}
            <span className="ps-1">تومان</span>
          </p>
          <div>
            {basket.cart.length > 0 && (
              <button className="bg-amber-600 px-3 py-2 text-white rounded-lg cursor-pointer hover:bg-amber-700 transition duration-500 ease">
                ادامه خرید
              </button>
            )}
            <button
              onClick={handleCloseCart}
              className="px-6 py-2 ms-2 border-1 border-amber-600 text-amber-600 rounded-lg opacity-50 cursor-pointer"
            >
              بستن
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
