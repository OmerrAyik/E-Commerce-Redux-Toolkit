import React from "react";
import "./App.css";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Home from "./Pages/Home";

import Navbar from "./Components/Navbar/Navbar";
import PageContainer from "./Container/PageContainer";
import Detail from "./Pages/Detail";
import Cart from "./Pages/Cart";

function App() {
  return (
    <div >
      <PageContainer>
        <Router>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products/:id" element={<Detail />}/>
            <Route path="/cart" element={<Cart />}/>
          </Routes>
        </Router>
      </PageContainer>
    </div>
  );
}

export default App;
