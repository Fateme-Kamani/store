"use client";

import { createContext, useState } from "react";

const UserRegisterContext = createContext({
  register: "",
  showForm: () => {},
  closeForm: () => {},
});

export function UserRegisterContextProvider({ children }) {
  const [userRegister, setUserRegister] = useState("");

  function showForm() {
    setUserRegister("form");
  }

  function closeForm() {
    setUserRegister("");
  }

  const userRegisterCtx = {
    register: userRegister,
    showForm,
    closeForm,
  };

  return (
    <UserRegisterContext.Provider value={userRegisterCtx}>
      {children}
    </UserRegisterContext.Provider>
  );
}

export default UserRegisterContext;
