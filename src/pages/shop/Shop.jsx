import React from 'react';
import HeroBanner from '../../assets/HeroBanner.png';
import Homebanner2 from '../../assets/Homebanner2.jpg';
import Product from './Product';
import Footer from '../../component/Footer';


const Shop = () => {
    return (
        <section className=' min-h-screen'>
            <div className= 'w-full h-[450px] bg-cover bg-center flex justify-center items-center' style={{ backgroundImage: `url(${Homebanner2})`}}>
                <h1 className='text-4xl font-bold text-white'>Shop Our Product</h1>
            </div>
            <Product headline="What's Your Choice"/>
            <Footer/>

        </section>
        
    );
};

export default Shop;