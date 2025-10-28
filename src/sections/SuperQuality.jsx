import React from "react";
import { shoe8 } from "../assets/images";

const SuperQuality = () => {
  return (
    <section id="about-us" className="flex flex-col md:flex-row gap-8">
      <div className="leftSide justify-center flex flex-col gap-5">
        <h1 className="capitalize text-2xl md:text-4xl font-semibold md:font-bold">
          We provide with <span className="text-coral-red">super </span> <br />
          <span className="text-coral-red">Quality</span>
        </h1>

        <p className="mt-2 lg:max-w-lg text-slate-gray text-lg">
          Ensuring premium comfort and style, our meticulously crafted footwear
          is designed to elevate your experience, providing you with unmatched
          quality, innovation, and a touch of elegance.
        </p>
        <p className="mt-6 lg:max-w-lg text-slate-gray text-lg">
          Our dedication to detail and excellence ensures your satisfaction.
        </p>

        <button className="py-2 px-6 bg-coral-red text-white rounded-full font-medium  w-1/2 md:w-2/5 cursor-pointer mt-2 ">
          View Details
        </button>
      </div>

      <div className="rightSide flex-1 flex items-center justify-center">
        <img src={shoe8} alt="product shoe" className="w-8/10" />
      </div>
    </section>
  );
};

export default SuperQuality;
