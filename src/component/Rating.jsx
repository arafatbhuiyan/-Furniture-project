import React from "react";
import { AiFillStar } from "react-icons/ai";
import { AiOutlineStar } from "react-icons/ai";
const Rating = ({ rating }) => {
  const totalStars = 5;

  return (
    <div className="flex space-x-1">
      {Array.from({ length: totalStars }, (_, index) => {
        const starIndex = index + 1;
        return starIndex <= rating ? (
          <AiFillStar key={index} className="text-yellow-500 !text-yellow-500" />
        ) : (
          <AiFillStar key={index} className="text-yellow-500 dark:text-yellow-500" />
        );
      })}
    </div>
  );
};

export default Rating;
