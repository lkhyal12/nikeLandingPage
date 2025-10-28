import React from "react";
import { star } from "../assets/icons";

const ReviewCard = ({ imgURL, customerName, feedback, rating }) => {
  return (
    <div className="flex flex-col gap-5 items-center mt-5">
      <img src={imgURL} alt={customerName} className="w-25 h-25 rounded-full" />
      <p className="text-slate-gray max-w-sm text-center">{feedback}</p>

      <div className="flex gap-2 items-center">
        <img src={star} alt="star" className="w-5 h-5" />
        <span className="font-semibold">({rating})</span>
      </div>
      <h3 className="font-semibold text-lg">{customerName}</h3>
    </div>
  );
};

export default ReviewCard;
