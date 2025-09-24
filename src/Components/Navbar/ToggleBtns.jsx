import React from 'react';

const ToggleBtns = ({setToggleStatus, toggleStatus}) => {
  return (


           <div className='text-right mt-[50px]'>
        <button onClick={() => setToggleStatus("All")} className={`${toggleStatus === "All" ? "!bg-purple-500 !text-white" : ""} toggle-btn rounded-l-md `}>All</button>
        <button onClick={() => setToggleStatus("Pending")} className={`${toggleStatus === "Pending" ? "!bg-purple-500 !text-white" : ""} toggle-btn`}>Pending</button>
        <button onClick={() => setToggleStatus("Submitted")} className={`${toggleStatus === "Submitted" ? "!bg-purple-500 !text-white" : ""} toggle-btn`}>Submitted</button>
        <button onClick={() => setToggleStatus("Reviewed")} className={` ${toggleStatus === "Reviewed" ? "!bg-purple-500 !text-white" : ""} toggle-btn rounded-r-md `}>Reviewed</button>
       </div>
  );
};

export default ToggleBtns;