import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../Pages/Home/Header/Navbar';
import Footer from '../Pages/Home/Footer/Footer';
 import AOS from 'aos';
import 'aos/dist/aos.css'; 
AOS.init({
    duration: 1000, 
});

const Root = () => {
      
    return (
        <div className='pt-3'>
            <Navbar></Navbar>
         <Outlet />
           <Footer></Footer>
        </div>
    );
};

export default Root;