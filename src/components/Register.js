"use client";

import { useContext } from "react";
import Modal from "./Modal";
import UserRegisterContext from "@/store/UserRegister";

export default function Register() {
  const userRegisterCtx = useContext(UserRegisterContext);

  function handleCloseForm() {
    userRegisterCtx.closeForm();
  }

  return (
    <Modal open={userRegisterCtx.register === "form"} onClose={handleCloseForm}>
      <div className="flex justify-between items-center mb-3">
        <h2 className="font-bold text-sm lg:text-lg">ورود | ثبت نام</h2>
        <i
          onClick={handleCloseForm}
          className="bi bi-x text-sm lg:text-lg text-red-600 border-2 border-red-600 rounded-lg px-1 cursor-pointer"
        ></i>
      </div>
      <form className="bg-amber-50 flex flex-col justify-between h-[80%] p-4">
        <input
          className="rounded-lg ps-5 py-3 w-full border-2 border-amber-100 focus:outline focus:outline-amber-300 focus:placeholder:text-sm"
          type="email"
          placeholder="ایمیل"
          required
        />
        <button className="w-full bg-emerald-800 text-white rounded-lg py-3 text-lg">
          ورود
        </button>
      </form>
    </Modal>
  );
}
