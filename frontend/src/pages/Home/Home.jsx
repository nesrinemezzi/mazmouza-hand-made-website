import React from "react";
import "./Home.css";
import Header from "../../components/Header/Header";
import { useState } from "react";
import BestSeller from "../../components/BestSeller/BestSeller";
import ShopByCatgory from "../../components/ShopByCtagory/ShopByCatgory";

function Home() {
  return (
    <div className="home">
      <Header />
      <BestSeller />
      <hr className="divider" />
      <ShopByCatgory />
    </div>
  );
}

export default Home;
