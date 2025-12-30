import React from 'react';
import Homebanner2 from '../../assets/Homebanner2.jpg';
import { IoSearch } from "react-icons/io5";



const Hero = () => {
    return (
        <section className='h-screen relative bg-cover bg-center text-white' style={{ backgroundImage: `url(${Homebanner2})` }}>
            <div className='md:pt-30 pt-24 text-center space-y-5 md:1/2 mx-auto px-4'>
                <h1 className='text-4xl lg:text-5xl font-medium lg:leading-tight leading-snug'>Make your interior more <br /> minimalistic & modern</h1>
                <p className='text-xl font-normal lg:w-1/2 mx-auto'>Turn your room with panto into a lot more <br /> minimalist and modern with ease and speed</p>

                <div className="relative w-full max-w-sm mx-auto">
                    <input
                        type="text"
                        placeholder="Search....."
                        className="w-full text-black bg-white rounded-[20px] border-none py-3 pr-12 pl-4 text-lg sm:text-xl focus:outline-none"
                    />
                    <IoSearch className="absolute right-3 top-1/2 -translate-y-1/2 text-black text-lg sm:text-2xl" />
                </div>

            </div>

        </section>
    );
};

export default Hero;
