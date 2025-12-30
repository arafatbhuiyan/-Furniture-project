import React from 'react';
import Button from '../../component/Button';


const WhyChoose = () => {
    return (
        <div className='mt-23'>
            <section className='container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 items-center gap-8 md:grid-cols-12 text-left'>
                <div>
                    <h3 className='text-4xl font-bold'> Why <br /> Choosing Us</h3>
                </div>

                <div>
                    <h4 className='text-2xl font-semibold mt-4 mb-4'>Luxury facilities</h4>
                    <p className=' text-base mb-3'>The advantage of hiring a workspace with us is that givees you comfortable service and all-around facilities.</p>
                    <Button text="Lern info" />
                </div>

                <div>
                    <h4 className='text-2xl font-semibold mt-4 mb-4'>Affordable Price</h4>
                    <p className=' text-base mb-3'>You can get a workspace of the highst quality at an affordable price and still enjoy the facilities that are oly here.</p>
                    <Button text="Lern info" />
                </div>

                <div>
                    <h4 className='text-2xl font-semibold mt-4 mb-4'>Many Choices</h4>
                    <p className=' text-base mb-3'>We provide many unique work space choices so that you can choose the workspace to your liking.</p>
                    <Button text="Lern info" />
                </div>
            </section>
        </div>
    );
};

export default WhyChoose;