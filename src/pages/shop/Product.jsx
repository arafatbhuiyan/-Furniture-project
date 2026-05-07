import { products } from '../../utils/prodect';
import ProductCard from './ProductCard';
import React, { useState } from 'react';
import ButtonIcon from "../../assets/ButtonIcon.png";

const Product = ({ headline }) => {
    const itmes = ["Chair", "Beds", "Sofa", "Lamp"]
    const [selectedCatagory, setSelectedCatagory] = useState("Chair")
    const [visibleProduts, setVisibleProduts] = useState(4)
    const filteredproducts = products.filter((product) => product.category === selectedCatagory)
    const loadMoreProduts = () => {
        setVisibleProduts((prev) => prev + 4)
    }


    return (
        <div>
            <div className=' container '>
                <h2 className='text-center font-bold text-4xl my-14 '>{headline}</h2>
            </div>
            <div className='bg-[#EEEEEE] max-w-md mx-auto sm:rounded-full md:p-2.5 py-5 mb-18"'>
                <div className='flex flex-col sm:flex-row items-center md:justify-between justify-center gap-4'>
                    {
                        itmes.map((catagory) => (
                            <button
                                onClick={() => {
                                    setSelectedCatagory(catagory)
                                    setVisibleProduts(4)
                                }}
                                key={catagory} className={`py-1.5 sm:px-5 px-8 rounded-full hover:bg-amber-500 hover:text-white cursor-pointer transition-color ${selectedCatagory === catagory ? 'bg-white' : ''}`}>
                                {catagory}
                            </button>
                        ))
                    }
                </div>
            </div>
            <div className=' container grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6'>
                {
                    filteredproducts.slice(0, visibleProduts).map((product, index) => (
                        <ProductCard key={index} product={product} />
                    ))
                }
            </div>


            {
                visibleProduts < filteredproducts.length && (
                    <div className='flex justify-center items-center mt-8'>
                        <button
                            onClick={loadMoreProduts}
                            className='text-lg font-semibold text-amber-700 flex gap-2 cursor-pointer'>
                            View all
                            <img src={ButtonIcon} alt="" />
                        </button>
                    </div>

                )
            }
        </div>
    );
};

export default Product;