import React from 'react';
import { Carousel } from 'react-responsive-carousel';
import "react-responsive-carousel/lib/styles/carousel.min.css";
const Banner = () => {
    return (
        <div className='max-w-6xl mx-auto mb-10 rounded-lg mt-10'>
              <Carousel  autoPlay={true} infiniteLoop={true} 
              showArrows={false} showStatus={false}
              showThumbs={false} interval={3000}>
                <div>
                    <img src="/src/assets/banner/banner1.png" />
                   
                </div>
                <div>
                    <img src="/src/assets/banner/banner2.png" />
                  
                </div>
                <div>
                    <img src="/src/assets/banner/banner3.png" />
                  
                </div>
            </Carousel>
        </div>
    );
};

export default Banner;