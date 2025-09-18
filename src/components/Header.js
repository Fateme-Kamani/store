"use client";

import UserRegisterContext from "@/store/UserRegister";
import { useContext } from "react";

export default function Header() {
  const userRegisterCtx = useContext(UserRegisterContext);
  function handleshowForm() {
    userRegisterCtx.showForm();
  }
  return (
    <header>
      <div className="fixed top-0 left-0 w-full z-10">
        <div className="flex justify-between items-center bg-emerald-800 px-4 py-2">
          <i className="bi bi-list text-3xl block text-amber-600 font-extraboldbold"></i>
          <i className="bi bi-stars text-amber-600 text-5xl font-bold block ms-20"></i>
          <button
            onClick={handleshowForm}
            className="bg-amber-600 text-white px-3 py-2 rounded-lg cursor-pointer"
          >
            ورود | ثبت نام
          </button>
        </div>
      </div>
    </header>
  );
}
