import React from "react";
import Heading from "../Heading/Heading";
import { RiArrowRightWideLine } from "react-icons/ri";
import { RiArrowLeftWideFill } from "react-icons/ri";
import Customer1 from "../../assets/customer1.jpg";
import Customer2 from "../../assets/customer2.jpg";
import Customer3 from "../../assets/customer3.jpg";
import Customer4 from "../../assets/customer4.jpg";
import Customer5 from "../../assets/customer5.jpg";



import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";

const Testimonials = () => {
  return (
    <section>
      <div className="mx-auto max-w-[1400px] px-10 py-20">
        {/* Heading */}
        <Heading span="Customer" content="Says" />

        {/* Button div */}
        <div className="flex justify-end gap-x-3">
          <button className="custom-prev bg-zinc-100 text-xl text-zinc-600 h-11 w-11 flex justify-center items-center hover:bg-gradient-to-b from-orange-400 to-orange-500 hover:text-white hover:cursor-white">
            <RiArrowLeftWideFill />
          </button>
          <button className="custom-next bg-zinc-100 text-xl text-zinc-600 h-11 w-11 flex justify-center items-center hover:bg-gradient-to-b from-orange-400 to-orange-500 hover:text-white hover:cursor-white">
            <RiArrowRightWideLine />
          </button>
        </div>

        <Swiper navigation={{
          nextEl:'.custom-next',
          prevEl:'.custom-prev'
        }}
        loop={true}
        breakpoints={{
          640:{slidesPerView: 1 , spaceBetween: 20},
          768:{slidesPerView: 2 , spaceBetween: 20},
          1024:{slidesPerView: 3 , spaceBetween: 20},
        }}
         modules={[Navigation]} className="mySwiper">
          {review.map((item) => {
            return (
              <SwiperSlide key={item.id}className="bg-zinc-100 rounded-xl p-8 mt-5">
                <div className="flex gap-7">
                  <div className="h-16 w-16 rounded-full outline-2 outline-orange-600 out-offset-4 overflow-hidden">
                    <img src={item.image} className="w-full h-full object-cover" alt="" />
                  </div>
                  <div>
                    <h5 className="text-xl font-bold">{item.name}</h5>
                    <p className="text-zinc-600">{item.profession}</p>
                    <span>{item.rating}</span>
                    <div className="mt-5 max-w-70">
                      <p className="text-zinc-600 min-h-[15vh]">
                        {item.para}
                      </p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>

      </div>
    </section>
  );
};

export default Testimonials;

const review = [
  {
    id: 1,
    name: "Parth",
    image: Customer1,
    profession: "Food-Vloger",
    rating: "⭐⭐",
    para: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Laboriosam amet necessitatibus beatae blanditiis magnam, impedit fugiat ad tenetur architecto ducimus",
  },
  {
    id: 2,
    name: "Shivansh",
    image: Customer2,
    profession: "Food-Vloger",
    rating: "⭐⭐⭐⭐⭐",
    para: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Laboriosam amet necessitatibus beatae blanditiis magnam, impedit fugiat ad tenetur architecto ducimus",
  },
  {
    id: 3,
    name: "Ritesh",
    image: Customer3,
    profession: "Food-Vloger",
    rating: "⭐⭐⭐⭐⭐",
    para: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Laboriosam amet necessitatibus beatae blanditiis magnam, impedit fugiat ad tenetur architecto ducimus",
  },
  {
    id: 4,
    name: "Rajdeep",
    image: Customer4,
    profession: "Food-Vloger",
    rating: "⭐⭐⭐",
    para: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Laboriosam amet necessitatibus beatae blanditiis magnam, impedit fugiat ad tenetur architecto ducimus",
  },
  {
    id: 5,
    name: "Raju",
    image: Customer5,
    profession: "Food-Vloger",
    rating: "⭐⭐⭐⭐⭐",
    para: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Laboriosam amet necessitatibus beatae blanditiis magnam, impedit fugiat ad tenetur architecto ducimus",
  },
  // {
  //   id:6,
  //   name:'Rishabh',
  //   image:Customer6,
  //   profession:'Food-Vloger',
  //   rating:'⭐⭐⭐⭐',
  //   para:'Lorem ipsum dolor sit amet consectetur adipisicing elit. Laboriosam amet necessitatibus beatae blanditiis magnam, impedit fugiat ad tenetur architecto ducimus'
  // },
];
