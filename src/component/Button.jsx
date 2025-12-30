import React from 'react';
import ButtonIcon from '../assets/ButtonIcon.png';

const Button = ({text}) => {
    return (
        <button className='text-sm text-amber-700 flex gap-2 cursor-pointer'>
            {text}
            <img src={ButtonIcon} alt="" />
        </button>
    );
};

export default Button;