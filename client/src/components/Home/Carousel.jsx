import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import Sliders from './Sliders';

const Carousel = ({sliders}) => {
    
    return (
        <div className='mt-16 container px-6 py-1 mx-auto -z-20'>
            <Swiper
            spaceBetween={30}
        centeredSlides={true}
        autoplay={{
            delay: 3000,
            disableOnInteraction: false,
        }}
        navigation={true}
        pagination={{
            clickable: true,
        }}
        keyboard={true}
        modules={[Navigation, Pagination, Autoplay]}
        className="mySwiper"
      >
        {
            sliders && sliders?.map((slider) => (
                <SwiperSlide key={slider._id}>
                    <Sliders image={slider.image} title={slider.title} price={slider.price} />
                </SwiperSlide>
            ))
        }
        
      </Swiper>
        </div>
    );
};

export default Carousel;