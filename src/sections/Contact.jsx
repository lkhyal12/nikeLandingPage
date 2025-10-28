import React from "react";

const Contact = () => {
  return (
    <section
      id="contact-us"
      className="flex flex-col lg:flex-row  items-center gap-5 max-md:gap-7 py-20n"
    >
      <div className="leftSide flex-1">
        <h1 className="capitalize text-2xl font-bold md:text-4xl">
          Sign Up for <span className="text-coral-red">Update </span>&
          newsletter
        </h1>
      </div>
      <div className="rightSide flex-1 rounded-full border border-solid  border-gray-500 flex gap-1 items-center max-lg:w-full">
        <input
          type="text"
          placeholder="subcribe@nike.com"
          className="px-2 text-[18px]  py-4 max-sm:py-3 flex-3 border-0 outline-0"
        />
        <button className="flex-1 bg-coral-red text-white rounded-full py-4 font-medium cursor-pointer border-coral-red max-sm:py-3">
          Subscribe
        </button>
      </div>
    </section>
  );
};

export default Contact;
