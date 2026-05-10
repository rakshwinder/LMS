"use client";

import { ToastContainer } from "react-toastify";

export default function ToastProvider() {
  return (
    <ToastContainer
      position="top-right"
      className={"mt-15"}
      autoClose={1000}
      hideProgressBar={true}
      newestOnTop={false}
      closeOnClick
      rtl={false}
      pauseOnFocusLoss
      draggable
      pauseOnHover
      toastClassName={(context) => {
        const type = context?.type;

        const base =
          "mb-4 relative overflow-hidden flex items-center justify-between rounded-xl border p-4 shadow-[0_8px_30px_rgb(0,0,0,0.12)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.4)] text-[14px] font-semibold w-full backdrop-blur-2xl transition-all";

        if (type === "success") {
          return base + " bg-white/95 dark:bg-background/95 border-success dark:border-success text-success dark:text-success";
        }

        if (type === "error") {
          return base + " bg-white/95 dark:bg-background/95 border-danger dark:border-danger text-danger dark:text-danger";
        }

        // default / info
        return base + " bg-white/95 dark:bg-background/95 border-primary/20 dark:border-primary/20 text-primary dark:text-primary";
      }}
    />
  );
}
