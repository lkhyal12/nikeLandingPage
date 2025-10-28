import React from "react";
import { offer } from "../assets/images";

const SpecialOffers = () => {
  return (
    <section
      id="specialOffers"
      className="flex  flex-col-reverse md:flex-row gap-10 "
    >
      <div className="flex-1">
        <img src={offer} alt="offerImg" className="w-full" />
      </div>

      <div className="rightSide flex-1 flex justify-center  flex-col gap-5">
        <h1 className="capitalize text-2xl md:text-4xl font-semibold md:font-bold max-md:text-3xl max-md:font-bold">
          Special
          <span className="text-coral-red"> Offers</span>
        </h1>

        <p className="mt-2 lg:max-w-lg text-slate-gray text-lg">
          Embark on a shopping journey that redefines your experience with
          unbeatable deals. From premier selections to incredible savings, we
          offer unparalleled value that sets us apart.
        </p>
        <p className="mt-6 lg:max-w-lg text-slate-gray text-lg">
          Navigate a realm of possibilities designed to fulfill your unique
          desires, surpassing the loftiest expectations. Your journey with us is
          nothing short of exceptional.
        </p>

        <div className="flex flex-wrap max-md:flex-col gap-4">
          <button className="py-2 px-6 bg-coral-red text-white rounded-full font-medium  w-1/2 md:w-2/5 cursor-pointer mt-2 ">
            View Details
          </button>

          <button className="py-2 px-6 border-coral-red text-coral-red rounded-full font-medium  w-1/2 md:w-2/5 cursor-pointer mt-2 ">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
};

export default SpecialOffers;
