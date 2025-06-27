import React from "react";
import Header from "./components/header/Header";
import { Route, Routes } from "react-router-dom";
import SingleRoute from "./pages/singleRoute/SingleRoute";
import Home from './pages/home/Home';

const App = () => {
  return (
    <div>
      <Header />
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/product/:id" element={<SingleRoute />} />
      </Routes>
    </div>
  );
};

export default App;
