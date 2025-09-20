import React from 'react';

const BeMerchant = () => {
    return (
        <div data-aos="zoom-in-up" className='max-w-6xl mx-auto my-10 bg-[#03373D] text-white p-16 rounded-lg
        flex bg-[url("/src/assets/be-a-merchant-bg.png")] items-center gap-10 bg-fit bg-top bg-no-repeat'>
          <div>
            <h1 className='text-4xl mb-6 font-bold'>Merchant and Customer Satisfaction is Our First Priority</h1>
            <p className='text-sm '>We offer the lowest delivery charge with the highest value along 
                with 100% safety of your product. Pathao courier 
                delivers your parcels in every corner of Bangladesh right on time.</p>
                <div className='mt-6 flex gap-4'>
                    <button className='btn btn2 rounded-2xl '>Become a Merchant</button>
                    <button className='btn rounded-2xl secondary bg-[#03373D]
                     border-[#CAEB66]'>Earn with Profast Courier</button>
                </div>
            </div>  
          <div>
            <img src="src/assets/location-merchant.png" alt="" />
          </div>
        </div>
    );
};

export default BeMerchant;