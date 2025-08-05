import React from 'react';

const CategorySection = ({heading, subHeading}) => {
    return (
        <div className='container text-center md:w-4/12 mx-auto mt-20 mb-8'>
            <h3 className='text-xl md:text-3xl uppercase'>{heading}</h3>
            <p className='text-yellow-600 border-b-4 py-4'>{subHeading}</p>
            
        </div>
    );
};

export default CategorySection;