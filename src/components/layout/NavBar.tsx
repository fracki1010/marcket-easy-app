import React from "react";
import { NavLink } from "react-router";
import { ROUTES } from "../../constants/routes";

const navClass = ({ isActive }: { isActive: boolean }) =>
  ["hover:underline ", isActive ? "text-orange-600 font-medium" : ""].join(" ");

const NavBar: React.FC = () => (
  <header className="sticky top-0 z-10 bg-white/80 dark:bg-neutral-800 backdrop-blur">
    <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3">
      <NavLink to={ROUTES.home} className="text-lg font-semibold dark:text-slate-100">
        Market Easy
      </NavLink>
      <nav className="flex items-center gap-4 text-sm text-gray-700 dark:text-slate-100">
        <NavLink to={ROUTES.home} className={navClass} end>
          Home
        </NavLink>
        <NavLink to={ROUTES.settings} className={navClass} end>
          Ajustes
        </NavLink>
        <a
          className="hover:underline"
          href="http://127.0.0.1:8000/docs"
          target="_blank"
          rel="noreferrer"
        >
          FastAPI Docs
        </a>
      </nav>
    </div>
  </header>
);

export default NavBar;
