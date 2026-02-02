// src/App.tsx

/*
  App Router
  ----------
  Requirements:
  - SPA with React Router
  - Pages: Home, Live Reports, AI, About
*/

import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./layout/MainLayout";

import Home from "./pages/Home";
import LiveReports from "./pages/LiveReports";
import AI from "./pages/AI";
import About from "./pages/About";

const App = () => {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/live-reports" element={<LiveReports />} />
          <Route path="/ai" element={<AI />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
};

export default App;
