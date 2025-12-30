import React from 'react';
import expricencesImg from '../../assets/expricences.png'
import Button from '../../component/Button';
import materialImg1 from '../../assets/material1.png';
import materialImg2 from '../../assets/material2.png';
import materialImg3 from '../../assets/material3.png';

const Meterials = () => {
    return (
        <div>
           <div className=' container my-24 flex flex-col md:flex-row items-center justify-between md:gap-20 gap-8 '>
                
                <div className='md:w-1/2'>
                    <h3 className=' uppercase text-lg font-semibold text-amber-700 mt-4 mb-4'>Materials</h3>
                    <h2 className=' capitalize text-4xl font-bold mb-4'>Very serious materials for making furniture</h2>
                    <p className=' text-black dark:text-white lg:w-1/2 mb-4'>Because panto was very serious about designing furniture for our environment, using a very expensive and famous capital but at a relatively low price</p>
                    <Button text='More Info' className="font-bold"/>
                </div>

                <div className='md:w-1/2 grid grid-cols-2 md:grid-cols-3 md:items-end'>
                    <div>
                        <img src={materialImg1} alt="" />
                        <img src={materialImg2} alt="" />
                    </div>
                    <div className='md:col-span-2 col-span-1'>
                        <img src={materialImg3} alt="" className=' w-full md:h-[541px]'/>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Meterials;