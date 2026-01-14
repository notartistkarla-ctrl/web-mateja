import React from "react";
import Header from "./components/Header";
import Footer from "./components/footer";
import Home from "./pages/home";
import { Route, Routes } from "react-router-dom";

export default function App (){
  return (
    <div className="app">
      <Header />
      <Routes>
          <Route path="/" element={<Home />}/>
      </Routes>
      <Footer />
    </div>
  );
}