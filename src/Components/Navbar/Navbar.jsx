import React from 'react';

const Navbar = () => {
  return (
    <div className='flex gap-2 max-md:flex-col justify-between text-2xl mb-[50px] items-center '>
      <h1 className='text-purple-600 font-bold text-[34px]'>Ph University</h1>
      <div className='flex max-lg:flex-col gap-5 items-center'>
        <div className='flex gap-3 items-center'>
          <a href="#">Home</a>
          <a href="#">Faculty</a>
          <a href="#">Students</a>
          <a href="#">Contact</a>
        </div>
        <button className='bg-violet-600 text-white rounded-md p-2'>+New Assignment</button>
      </div>
    </div>
  );
};

export default Navbar;