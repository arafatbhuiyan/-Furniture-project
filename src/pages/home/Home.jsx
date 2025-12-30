import React from 'react';
import Hero from './Hero';
import WhyChoose from './WhyChoose';
import Product from '../shop/Product';
import Experiences from './Experiences';
import Meterials from './Meterials';
import Testimonials from './Testimonials';
import Footer from '../../component/Footer';

const Home = () => {
    return (
        <div>
            <Hero />
            <WhyChoose/>
           <Product headline=" Best Your Product"/>
           <br />
           <br />
           <Experiences/>
           <br />
           <br />
           <Meterials/>
           <br />
           <br />
           <Testimonials/>
           <br />
           <br />
           <Footer/>
        </div>
    );
};

export default Home;