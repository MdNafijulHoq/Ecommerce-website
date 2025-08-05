import React from 'react';

const Sliders = ({image, title, price}) => {
   
    return (
        <div
      className='w-full bg-center bg-cover h-[38rem]'
      style={{
        backgroundImage: `url(${image})`
      }}
    >
      <div className='flex items-center justify-center w-full h-full bg-gray-900/70'>
        <div className='text-center'>
          <h1 className='text-3xl font-semibold text-white lg:text-4xl'>
           {title}
          </h1>
          <br />
            <h1 className='text-xl font-semibold text-white lg:text-2xl'>
                {price}
            </h1> 
        </div>
      </div>
    </div>
    );
};

export default Sliders;