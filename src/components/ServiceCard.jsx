import React from "react";

const ServiceCard = ({ imgURL, label, subtext }) => {
  //   console.log({ label });
  //   console.log({ subText });

  return (
    <div className="flex-1 sm:w-[350px] sm:min-w-[350px] w-full rounded-[20px] shadow-xl px-10 py-5">
      <div className="w-11 h-11 flex justify-center items-center bg-red-500 rounded-full ">
        <img src={imgURL} alt={label} width={25} height={25} />
      </div>

      <h3 className="mt-5 text-3xl leading-normal font-bold">{label}</h3>

      <p className="mt-3 wrap-break-word text-lg leading-normal text-gray-500">
        {subtext}
      </p>
    </div>
  );
};

export default ServiceCard;
