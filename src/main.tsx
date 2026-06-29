import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import App from "./App";
import HomePage from "./pages/HomePage";
import ImStuckPage from "./pages/ImStuckPage";
import LoginPage from "./pages/LoginPage";
import RescuePage from "./pages/RescuePage";
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<App />}>
          <Route index element={<HomePage />} />
          <Route path="im-stuck" element={<ImStuckPage />} />
          <Route path="login" element={<LoginPage />} />
          <Route path="rescue/:rescueId" element={<RescuePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
