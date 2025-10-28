import React from "react";

const ShoeCard = ({ imgUrl, changeBigShoeImg, bigShoeImg }) => {
  const handleClick = () => {
    if (bigShoeImg != imgUrl.bigShoe) {
      changeBigShoeImg(imgUrl.bigShoe);
    }
  };
  return (
    <div
      className={`border-2 rounded-xl ${
        bigShoeImg == imgUrl.bigShoe ? "border-coral-red" : "border-transparent"
      } cursor-pointer max-sm:flex-1`}
      onClick={handleClick}
    >
      <div className="flex justify-center items-center bg-blue-100 bg-center bg-cover sm:w-40 sm:h-40 rounded-xl max-sm:p-4">
        <img
          className="object-conyain"
          src={imgUrl.thumbnail}
          alt="thumbnail img"
        />
      </div>
    </div>
  );
};

export default ShoeCard;
