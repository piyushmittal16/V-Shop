import React, { useState } from "react";
import "./Home.css";
import bg from "../../assets/bg0.gif";
import { Category } from "../../Category";
import Product from "../../components/product/Product";
import { dummydata } from "../../dummydata";

const Home = () => {
let [cate,setCate]=useState(dummydata)
    function filterProduct(category) {
        const updatedata = dummydata.filter((item) => (item.category === category))
        setCate(updatedata)
}

  return (
    <div className="home">
      <div className="hero-bg">
        <img src={bg} alt="" />
      </div>
      <div className="category-section">
        {Category.slice(0, 5).map((item) => (
            <div className="category-card" onClick={() => {
                filterProduct(item.name)
          }} >
            <img src={item.image} alt="" />
            <span>{item.name}</span>
          </div>
        ))}
      </div>
       
        <h1>Trending Products</h1>
          
      <div className="product-section">
        {cate.slice(0, 7).map((item) => (
          <Product name={item.name} image={item.image} price={item.price} id={item.id} />
        ))}
      </div>
    </div>
  );
};

export default Home;
