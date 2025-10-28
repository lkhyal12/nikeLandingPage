import React from "react";
import { star } from "../assets/icons/index";
const ProductCard = ({ product }) => {
  return (
    <div className="flex flex-col gap-4">
      <img
        src={product.imgURL}
        alt={product.name}
        className="rounded-2xl w-3/4 sm:w-full object-contain"
      />
      <div className="flex justify-start items-center gap-2">
        <img className="w-[18px]" src={star} alt="starImg" />
        <p className="text-slate-gray font-medium">(4.5)</p>
      </div>
      <h3 className=" font-semibold text-xl">{product.name}</h3>
      <p className=" text-coral-red opacity-90 text-lg font-medium transform -translate-y-3">
        {product.price}
      </p>
    </div>
  );
};

export default ProductCard;
