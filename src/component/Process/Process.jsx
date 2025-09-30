import React from "react";
import Heading from "../Heading/Heading";
import {
  TbCircleNumber1Filled,
  TbCircleNumber2Filled,
  TbCircleNumber3Filled,
  TbCircleNumber4Filled,
} from "react-icons/tb";
import { MdFactory } from "react-icons/md";
import { CiDeliveryTruck } from "react-icons/ci";
import { SlBadge } from "react-icons/sl";
import { PiPlantThin } from "react-icons/pi";

const Process = () => {
  const renderSteps = steps.map((item) => {
    return (
      <div key={item.id} className={`min-w-[300px] flex-1 basis-[300px] ${item.id %2 === 0 ? 'xl:-mt-80' : ''} gap-x-5`}>
        <span className="flex rounded-full w-18 h-18 text-8xl text-white bg-zinc-800 outline-[3px] outline-offset-7 outline-zinc-800 outline-dashed justify-center items-center md:mx-auto ">
          {item.number}
        </span>
        <div className="flex items-center mt-10 gap-x-5 ">
          <span className="flex bg-gradient-to-b from-orange-400 to-orange-500 text-white w-15 h-15 rounded-full justify-center items-center text-3xl">{item.icon}</span>

          <div className="flex-1">
            <h4 className="text-zinc-800 text-2xl font-bold">{item.title}</h4>
            <p className="text-zinc-600 mt-2">{item.para}</p>
          </div>
        </div>
      </div>
    );
  });
  return (
    <section>
      <div id="process" className="max-w-[1400px] mx-auto py-30 px-10">
        <div>
          <div className="mr-auto w-fit ">
            <Heading span="Our" content=" Process" />
          </div>
          <div className="flex flex-wrap md:mt-20 mt-10 md:pt-35 justify-center items-center gap-y-17">{renderSteps}</div>
        </div>
      </div>
    </section>
  );
};

export default Process;

const steps = [
  {
    id: 1,
    number: <TbCircleNumber1Filled />,
    title: "Sourcing",
    para: "It is the long established fact that render",
    icon: <PiPlantThin />,
  },
  {
    id: 2,
    number: <TbCircleNumber2Filled />,
    title: "Manufacturing",
    para: "It is the long established fact that render",
    icon: <MdFactory />,
  },
  {
    id: 3,
    number: <TbCircleNumber3Filled />,
    title: "Quality Control",
    para: "It is the long established fact that render",
    icon: <SlBadge />,
  },
  {
    id: 4,
    number: <TbCircleNumber4Filled />,
    title: "Logistics",
    para: "It is the long established fact that render",
    icon: <CiDeliveryTruck />,
  },
];
