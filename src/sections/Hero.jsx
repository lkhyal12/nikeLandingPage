import React, { useState } from "react";
import Button from "../components/Button";
import { arrowRight } from "../assets/icons/index";
import { statistics, shoes } from "../constants/constants";
// import { Button, ShoeCard } from "../components";
import { bigShoe1 } from "../assets/images";
import ShoeCard from "../components/ShoeCard";
const Hero = () => {
  const [bigShoeImg, setBigShowImg] = useState(bigShoe1);
  return (
    <section
      id="home"
      className="w-full min-h-screen flex xl:flex-row flex-col justify-center gap-10 max-container   p-5"
    >
      <div className="relative xl:w-2/5 flex flex-col justify-center items-start w-full max-xl:padding-x lg:pl-10 pt-28">
        <p className="text-xl font-medium text-coral-red">
          Our summer collection
        </p>
        <h1 className="mt-10 font-palanquin text-8xl max-sm:text-[50px] max-sm:leading-[50px] font-bold ">
          <span className=" xl:bg-white xl:whitespace-nowrap relative z-10 pr-10">
            The New Arrival
          </span>
          <br />
          <span className="text-coral-red mt-3 inline-block">Nike </span> Shoes
        </h1>
        <p className="font-medium text-gray-500 text-lg leading-8 mt-6 mb-14 sm:max-w-sm">
          Discover stylish Nike arrivals, quality comfort, and innovation for
          your active life.
        </p>
        <Button label="Shop Now" iconUrl={arrowRight} />
        <div className="flex justify-start items-start gap-16 mt-20 flex-wrap">
          {statistics.map((stat, i) => (
            <div key={i} className="flex flex-col items-start">
              <p className="text-4xl font-bold">{stat.value}</p>
              <p className="leading-7 text-slate-gray font-medium">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* right section */}
      <div className="relative flex-1 flex justify-center items-center xl:min-h-screen max-xl:py-40 bg-blue-100/30 bg-hero bg-cover">
        <img
          src={bigShoeImg}
          alt="bigShoe Image"
          className="w-7/10 object-contain relative z-10"
        />
        <div className="flex sm:gap-6 gap-4 absolute -bottom-[5%] sm:left-[10%] max-sm:px-6">
          {shoes.map((shoe, i) => (
            <ShoeCard
              key={i}
              imgUrl={shoe}
              changeBigShoeImg={setBigShowImg}
              bigShoeImg={bigShoeImg}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
