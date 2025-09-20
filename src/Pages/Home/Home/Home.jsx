import React from 'react';
import Banner from '../Baner/Banner';
import HowItWorks from '../HowItWorks/HowItWorks';
import Services from '../Services/Services';
import Brands from '../Brands/Brands';
import ServiceHighlights from '../ServiceHighlights/ServiceHighlights';
import BeMerchant from '../BeMerchant/BeMerchant';
import Testimonials from '../Testimonials/Testimonials';
import FAQ from '../Faq/FAQ';


const Home = () => {
    return (
        <div>
       <Banner></Banner>
       <HowItWorks></HowItWorks>
       <Services></Services>
       <Brands></Brands>
       <ServiceHighlights></ServiceHighlights>
       <BeMerchant></BeMerchant>
       <Testimonials></Testimonials>
       <FAQ></FAQ>
        </div>
    );
};

export default Home;