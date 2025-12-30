import React from 'react';
import Homebanner2 from '../../assets/Homebanner2.jpg';
import Meterials from '../home/Meterials';
import Footer from '../../component/Footer';


const About = () => {
    return (
        <section className=' min-h-screen'>
            <div className= 'w-full h-[450px] bg-cover bg-center flex justify-center items-center' style={{ backgroundImage: `url(${Homebanner2})`}}>
                <h1 className='text-4xl font-bold text-white'> About Our Products</h1>
            </div>
            <br />
            <br />
            <br />
            <Meterials/>
            <Footer/>
        </section>
    );
};

export default About;