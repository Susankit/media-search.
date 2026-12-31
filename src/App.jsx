import React from "react";
import { ToastContainer } from "react-toastify";

import { Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import CollectionPage from "./pages/CollectionPage";
import Header from "./components/Header";
import ResultPage from "./pages/ResultPage";
import PreviewPage from "./pages/PreviewPage";

const App = () => {
  return (
    <div className="min-h-screen text-white bg-(--bg-primary) w-full">
      {/* <div className="sticky top-0  z-50 bg-(--bg-primary)/70  backdrop-blur-lg">
        <Header />
      </div> */}
      <div className="sticky top-0 z-50">
        <div className="relative">
          <div className="absolute inset-0 backdrop-blur-lg bg-(--bg-primary)/20 mask-[linear-gradient(to_bottom,black_0%,black_45%,transparent_100%)]"></div>

          <div className="relative z-10">
            <Header />
          </div>
        </div>
      </div>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/collection" element={<CollectionPage />} />
        <Route path="/results" element={<ResultPage />} />
        <Route path="/preview" element={<PreviewPage />}/>
      </Routes>
      {/* <HomePage /> */}
      <ToastContainer />
    </div>
  );
};

export default App;
