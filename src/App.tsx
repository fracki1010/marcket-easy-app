import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import MainLayout from "./components/layout/MainLayout";

import {Setting} from "./app/pages/Setting";
import { ROUTES } from "./constants/routes";
import { Home } from './app/pages/Home';

const NotFound: React.FC = () => (
  <div className="p-6">
    <h1 className="text-xl font-semibold mb-2">404 - No encontrado</h1>
    <p className="text-sm text-gray-600">La página que buscas no existe.</p>
  </div>
);

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path={ROUTES.root} element={<Navigate to={ROUTES.home} replace />} />
          <Route path={ROUTES.home} element={<Home />} />
          <Route path={ROUTES.settings} element={<Setting />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
};

export default App;
