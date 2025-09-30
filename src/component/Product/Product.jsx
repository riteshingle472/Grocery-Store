import React, { useState } from "react";
import Heading from "../Heading/Heading";
import ProductList from "../ProductList/ProductList";
import Card from "../Cards/Card";
import Button from "../Button/Button";
import { NavLink } from "react-router-dom";

const Product = () => {
  const categories = ["All", "Fruits", "Vegetable", "Dairy", "Non-Veg"];
  const [activeTab, setActiveTab] = useState("All");

  let filteredItem =
    activeTab === "All"
      ? ProductList
      : ProductList.filter((item) => item.Category === activeTab);

  const renderProductList = filteredItem.slice(0, 8).map((product) => {
    return (
      <Card
        key={product.id}
        image={product.image}
        title={product.name}
        price={product.price}
        category={product.Category}
        like={product.like}
      />
    );
  });

  return (
    <section>
      <div id="product" className="max-w-[1400px] px-10 py-20 mx-auto">
        <Heading span="Our " content="Product" />
        <div className="flex gap-2 justify-center mt-12 items-center flex-wrap">
          {categories.map((Category) => {
            return (
              <button
                key={Category}
                className={`px-3 py-2 sm:text-md text-sm md:text-lg rounded-sm cursor-pointer flex flex-wrap ${
                  activeTab === Category
                    ? "text-white bg-gradient-to-b from-orange-400 to-orange-500 "
                    : "bg-zinc-100"
                }`}
                onClick={() => {
                  setActiveTab(Category);
                }}
              >
                {Category}
              </button>
            );
          })}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 flex-wrap mt-20">{renderProductList}</div>
        <div className="text-center mt-10">
          <NavLink to={'/allproduct'}>
            <Button content="See All" />
          </NavLink>
        </div>
      </div>
    </section>
  );
};

export default Product;
