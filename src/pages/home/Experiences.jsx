import React from 'react';
import expricencesImg from '../../assets/expricences.png'
import Button from '../../component/Button';

const Experiences = () => {
    return (

        <div className='container my-24 flex flex-col md:flex-row items-center justify-between md:gap-20 gap-8 '>
            <div className='md:w-1/2 md:h-[541px]'>
                <img src={expricencesImg} alt="" className='h-full w-full' />
            </div>
            <div className='md:w-1/2'>
                <h3 className=' uppercase text-lg font-semibold text-amber-700 mt-4 mb-4'>experiences</h3>
                <h2 className=' capitalize text-4xl font-bold mb-4'>we provide you the  best experience</h2>
                <p className=' text-black dark:text-white lg:w-2/3 mb-4'>You don’t have to worry about the result because all of these interiors are made by people who are professionals in their fields with an elegant and lucurious style and with premium quality materials</p>
                <Button text='More Info' className="font-bold" />
            </div>
        </div>


    );
};

export default Experiences;