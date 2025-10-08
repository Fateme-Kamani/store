"use client";

import { useEffect, useRef } from "react";

export default function Modal({ children, open, onClose }) {
  const dialog = useRef();
  useEffect(() => {
    const modal = dialog.current;
    if (open) {
      modal.showModal();
    }
    return () => {
      modal.close();
    };
  }, [open]);
  return (
    <dialog
      className="mx-auto my-auto p-4 rounded-sm w-full lg:w-1/3 text-sm h-1/2 lg:h-1/3"
      ref={dialog}
      onClose={onClose}
    >
      {children}
    </dialog>
  );
}
