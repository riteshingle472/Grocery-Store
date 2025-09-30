import React from "react";

const Heading = (props) => {
  return (
    <div className="w-fit mx-auto mb-10">
      <h2 className="lg:text-5xl text-3xl font-semibold tent-zinc-800">
        <span className="text-orange-500">{props.span}</span>{props.content}
      </h2>
      <div className="h-[3px] lg:w-34 w-20 bg-orange-300 lg:mt-6 mt-3 ml-auto"></div>
    </div>
  );
};

export default Heading;

