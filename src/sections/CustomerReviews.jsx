import React from "react";
import { reviews } from "../constants/constants";
import ReviewCard from "../components/ReviewCard";
console.log(reviews);

const CustomerReviews = () => {
  return (
    <section id="reviews" className="flex flex-col gap-4 items-center">
      <h1 className="text-xl md:text-4xl font-bold">
        What Our <span className="text-coral-red">Customers</span> Say ?
      </h1>
      <p className="text-slate-gray max-w-sm text-center mt-4 text-md font-medium">
        Hear genuine stories from our satisfied customers about their
        exceptional experiences with us.
      </p>

      <div className="flex flex-col gap-6 md:flex-row">
        {reviews.map((rv) => (
          <ReviewCard key={rv.customerName} {...rv} />
        ))}
      </div>
    </section>
  );
};

export default CustomerReviews;
