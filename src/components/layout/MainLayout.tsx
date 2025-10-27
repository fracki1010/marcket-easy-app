import React from "react";
import NavBar from "./NavBar";

const MainLayout: React.FC<React.PropsWithChildren> = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-neutral-900">
      <NavBar />
      <main className="mx-auto max-w-5xl p-6">{children}</main>
    </div>
  );
};

export default MainLayout;
