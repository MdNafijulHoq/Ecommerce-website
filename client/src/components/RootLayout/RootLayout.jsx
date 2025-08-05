import React from 'react';
import Navbar from '../Navbar';
import Footer from '../Footer';


const RootLayout = ({children}) => {
    return (
        <>
        <Navbar/>
       <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 min-h-[calc(100vh-125px)]'>
       {
            children
        }
       </div>
        <Footer/>
        </>
    );
};

export default RootLayout;