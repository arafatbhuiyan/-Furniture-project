import React, { useContext } from "react";
import { getImgUrl } from "../../utils/getImgUrl";
import Product from "./Product";
import Rating from "../../component/Rating";
import { FaPlus } from "react-icons/fa6";
import { CartContext } from "../../context/CartContext";

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(CartContext);

  const hendelClick = () => {
    addToCart(product);
  };

  return (
    <div>
      <div className="bg-amber-50 my-9">
        <img src={getImgUrl(`${product.imageUrl}`)} alt="" />
      </div>
      <div className=" bg-white dark:bg-black">
        <h4 className="text-base mb-1">{product.category}</h4>
        <h3 className="font-semibold text-xl mb-2">{Product.name}</h3>
        <Rating rating="product.rating" />
        <div className=" mt-5 flex justify-between items-center">
          <p className=" text-black dark:text-white font-bold text-lg">
            <sup>$</sup> <span>{product.price}</span>
          </p>
          {/* ---------plus icon-------- */}
          <button
            onClick={hendelClick}
            className="bg-black hover:bg-black/50 text-white p-2 rounded-full cursor-pointer"
          >
            <FaPlus />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
