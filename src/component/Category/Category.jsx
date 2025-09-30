import React from "react";
import Heading from "../Heading/Heading";
import Button from "../Button/Button";
import Fruits from '../../assets/fruits-and-veggies.png'
import SeaFood from '../../assets/meat-and-seafood.png'
import Dairy from '../../assets/dairy-and-eggs.png'
import { NavLink } from "react-router-dom";

const Category = () => {
  const renderCards = category.map((card)=>{
    return(
      <div key={card.id} className="flex-1 basis-[300px]">

        {/* Card Image Div */}
        <div className="w-full md:min-h-[30vh] min-h-[25vh] sm:min-h-[20vh]  relative">
          <img src={card.image} className="absolute bottom-0 -mb-14 object-cover max-h-full max-w-full" />
        </div>

        {/* Card Content Div */}
        <div className="bg-zinc-50 pt-17 rounded-xl p-8">
          <h1 className="font-semibold lg:text-3xl/14 text-3xl/15 text-zinc-800">{card.title}</h1>
          <p className="mt-3 text-zinc-800 mb-9 ">{card.disciption}</p>
          <NavLink to={card.path}><Button content='See All'/></NavLink>
        </div>
      </div>
    )
  })
  return (
    <section>
      <div id="category" className="py-20  max-w-[1400px] mx-auto px-10">
        <Heading content='By Category' span="Shop "/>

        {/* Category Cards */}
        <div className="flex flex-wrap gap-10 justify-center items-center lg:mt-15 md:mt-12 sm:mt-5">
          {renderCards}
        </div>
      </div>
    </section>
  );
};

export default Category;

// Object array for Category Card deltails
const category = [
    {
        id:1,
        title:'Fruits & Veggies',
        disciption:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequatur distinctio rem ipsam eius',
        image: Fruits,
        path:'/fruits',
    },
    {
        id:2,
        title:'Dairy & Eggs',
        disciption:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequatur distinctio rem ipsam eius',
        image: Dairy,
        path:'/dairy',
    },
    {
        id:3,
        title:'Meat & Sea Food',
        disciption:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequatur distinctio rem ipsam eius',
        image: SeaFood,
        path:'/seafood',
    },
]