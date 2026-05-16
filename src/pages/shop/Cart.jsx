import React, { useContext } from 'react';
import { CartContext } from '../../context/CartContext';
import { getImgUrl } from '../../utils/getImgUrl';

const Cart = () => {
    const { cartItems, removeFromCart } = useContext(CartContext);

    const totalPrice = cartItems.reduce((total, item) => total + item.price, 0);

    return (
        <div className='bg-[#ccd5ae]'>
            <div className='container mx-auto px-4 py-24 '>
            <h2 className='text-center font-bold text-4xl mb-14'>Your Cart</h2>

            {cartItems.length === 0 ? (
                <p className='text-center text-xl'>Your cart is empty.</p>
            ) : (
                <div className='flex flex-col md:flex-row gap-8'>
                    <div className='md:w-2/3'>
                        {cartItems.map((item) => (
                            <div key={item.cartId} className='flex items-center justify-between border-b py-4'>
                                <div className='flex items-center gap-4'>
                                    <div className='w-20 h-20 bg-amber-50 rounded-md p-2 flex items-center justify-center'>
                                        <img src={getImgUrl(`${item.imageUrl}`)} alt={item.name} className='max-w-full max-h-full object-contain' />
                                    </div>
                                    <div>
                                        <h3 className='font-semibold text-lg'>{item.name}</h3>
                                        <p className='text-gray-500'>{item.category}</p>
                                    </div>
                                </div>
                                <div className='flex items-center gap-6'>
                                    <p className='font-bold text-lg'>${item.price}</p>
                                    <button
                                        onClick={() => removeFromCart(item.cartId)}
                                        className='text-red-500 hover:text-red-700 font-semibold'
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className='md:w-1/3 bg-[#EEEEEE] p-6 rounded-lg h-fit'>
                        <h3 className='text-2xl font-bold mb-4'>Order Summary</h3>
                        <div className='flex justify-between mb-4'>
                            <span className='text-lg'>Items ({cartItems.length}):</span>
                            <span className='text-lg font-semibold'>${totalPrice}</span>
                        </div>
                        <div className='border-t border-gray-300 pt-4 flex justify-between'>
                            <span className='text-xl font-bold'>Total:</span>
                            <span className='text-xl font-bold text-amber-700'>${totalPrice}</span>
                        </div>
                        <button className='w-full bg-amber-700 text-white py-3 rounded-full mt-6 font-bold hover:bg-amber-800 transition-colors'>
                            Checkout
                        </button>
                    </div>
                </div>
            )}
        </div>
        </div>
        
    );
};

export default Cart;
