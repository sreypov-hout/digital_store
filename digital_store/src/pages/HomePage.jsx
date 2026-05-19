import Carousel from "../components/Carousel";
import React from "react";
import Category from "../components/Category";
import CatalogPage from "./CatalogPage";
import Beforenav from "../components/Befornav";
import Disccount from "../components/Discount";
import Banner from "../components/Banner";
import CardItem from "../components/CardItem";

const HomePage = () => {
  return (
    <div>
      <Carousel />
      <Category />
      <CardItem />
      <Beforenav />
      <Disccount />
      <Banner />
    </div>
  );
};

export default HomePage;
