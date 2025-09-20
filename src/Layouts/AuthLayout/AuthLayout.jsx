import React from 'react';
import { Link, Outlet } from 'react-router';

const AuthLayout = () => {
    return (
        <div className="flex justify-between flex-row-reverse w-full">
            
  
     <div className="w-1/2 bg-[#FAFDF0] flex items-center">
    <img
      src="/src/assets/authImage.png"
     
    />
    </div>
 
    <div className='flex-1 justify-center p-10'>
      <Link to='/'>
        <div className="flex items-end">
           <img className="mb-1" src="/src/assets/logo.png" alt="ProFast Logo" />
        <a className="font-extrabold text-2xl -ml-3">ProFast</a>
        </div>
        </Link>
      <Outlet></Outlet>
    </div>
  
</div>
    );
};

export default AuthLayout;