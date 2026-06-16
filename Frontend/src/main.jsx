import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Caterers from "./pages/Caterers";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      <Route path="/caterers" element={<Caterers />} />
      <Route path="*" element={<Caterers />} />
    </Routes>
  </BrowserRouter>
);
