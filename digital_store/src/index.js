import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import reportWebVitals from "./reportWebVitals";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import Navbar from "./components/Navbar";
import CardItem from "./components/CardItem";
import FooterPage from "./pages/FooterPage";
import CatalogPage from "./pages/CatalogPage";
import DetailPage from "./pages/DetailPage";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import HomePage from "./pages/HomePage";
import ShoppingCart from "./pages/ShoppingCart";
import PaymentPage from "./pages/PaymentPage";
import ErrorPage from "./pages/ErrorPage";
import Bestseller from "./components/Bestseller";
import Feature from "./components/Feature";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <Router>
      <Navbar />
      <Routes>
        <Route index element={<HomePage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/blog" element={<Bestseller />} />
        <Route path="/new" element={<CardItem />} />
        <Route path="/feature" element={<Feature/>} />
        <Route path="/blog" element={<DetailPage />} />
        <Route path="/catalog" element={<CatalogPage />} />
        <Route path="/detail" element={<DetailPage />} />
        <Route path="/cart" element={<ShoppingCart />} />
        <Route path="/payment" element={<PaymentPage />} />
        <Route path="/*" element={<ErrorPage />} />



      </Routes>
      <FooterPage />
    </Router>

    {/* <Carousel />
    <Category />
    <CardItem />
    <Beforenav />
    <Disccount />
    <Banner />
    <FooterPage />
    <CatalogPage />
    <Paginationpage />
    <DetailPage /> */}
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
