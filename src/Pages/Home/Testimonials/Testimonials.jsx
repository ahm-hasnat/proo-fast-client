
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectCoverflow, Navigation, Pagination } from 'swiper/modules';
import { FaArrowCircleLeft, FaArrowCircleRight, FaQuoteLeft } from 'react-icons/fa';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const testimonials = [
  {
    name: 'Amjad Hussain',
    role: 'Regular Product Shipper',
    quote:
      'A great customer-centric service by providing support and quick guidance when it’s needed the most.',
  },
  {
    name: 'Nadeem Uddin',
    role: 'Regular Product Shipper',
    quote:
      'A reliable and consistent delivery experience. Highly recommended for frequent parcel senders.',
  },
  {
    name: 'Fatima Noor',
    role: 'Business Owner',
    quote:
      'PickupRun has transformed how we manage deliveries — extremely efficient and reliable.',
  },
  {
    name: 'Zeeshan Malik',
    role: 'eCommerce Seller',
    quote:
      'The tracking updates are always spot-on. My customers love the visibility and transparency.',
  },
  {
    name: 'Rabia Shah',
    role: 'Frequent Shipper',
    quote:
      'Quick pickups, timely delivery, and 24/7 support — everything I need in a courier partner.',
  },
  {
    name: 'Hamza Khan',
    role: 'Retail Manager',
    quote:
      'PickupRun makes large-volume deliveries feel effortless. Their team is amazing!',
  },
];

const Testimonials = () => {
  return (
    <section className=" py-10 px-6 relative">
      {/* Section Heading */}
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold mb-2">What our customers are saying</h2>
        <p className="text-gray-600 max-w-xl mx-auto">
          Enhance products, retailers, and supply chain efficiency with PickupRun.
        </p>
      </div>

      {/* Swiper Container */}
      <div className="relative max-w-6xl mx-auto">
        <Swiper
          slidesPerView={3}
        centeredSlides={true}
        spaceBetween={64}
          modules={[EffectCoverflow, Navigation, Pagination,Autoplay]}
          effect="coverflow"
        
          loop={Infinity}
          autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        
          navigation={{
            nextEl: '.swiper-button-next-custom',
            prevEl: '.swiper-button-prev-custom',
          }}
          pagination={{
            el: '.swiper-pagination-custom',
            clickable: true,
          }}
          coverflowEffect={{
            rotate: 0,
            stretch: 0,
            depth: 120,
            modifier: 2.5,
            slideShadows: false,
          }}
          className="w-full"
        >
          {testimonials.map((t, idx) => (
            <SwiperSlide
              key={idx}
              className=" absolute -bottom-16 testimonial-slide transition-all
               duration-300"
            >
              <div className="bg-white shadow-xl p-8 rounded-xl text-center h-full">
                <FaQuoteLeft className="text-3xl text-neutral mb-4 mx-auto" />
                <p className="text-gray-700 mb-6 italic">“{t.quote}”</p>
                <div>
                  <p className="font-semibold">{t.name}</p>
                  <p className="text-sm text-gray-500">{t.role}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}

          {/* Navigation Arrows */}
          <div className='relative'>
            <div className="swiper-button-prev-custom absolute left-120 -bottom-3 
             transform -translate-y-1/2 z-10 text-3xl text-primary cursor-pointer px-4">
            <FaArrowCircleLeft/>
          </div>
          <div className="swiper-button-next-custom absolute right-120 -bottom-3  
          transform -translate-y-1/2 z-10 text-3xl text-primary cursor-pointer px-4">
           <FaArrowCircleRight/>
          </div>

          {/* Pagination */}
          <div className="relative swiper-pagination-custom mt-8 text-center" />
          </div>
         
        </Swiper>
      </div>
    </section>
  );
};

export default Testimonials;
