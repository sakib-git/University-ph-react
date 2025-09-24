import React, { use } from 'react';
import { useState } from 'react';
import ToggleBtns from './Navbar/ToggleBtns';
import Countbox from './Countbox';
import Card from './Card';
const IssueManagement = ({fetchPromise}) => {
   const [toggleStatus, setToggleStatus] = useState("All")
   const fetchData = use(fetchPromise)
   const [data, setData] = useState(fetchData)

   const filtered = toggleStatus === "All" ? data : data.filter(element => element.status === toggleStatus)
  //  console.log(data)
  //  console.log(fetchData)
    
  // console.log(toggleStatus)
  return (
 <div>

      <Countbox data={data}></Countbox>

             <ToggleBtns toggleStatus={toggleStatus} setToggleStatus={setToggleStatus}></ToggleBtns>


{
  filtered.length === 0 ? (
    <h2 className='font-bold text-[35px] text-center mt-20 text-purple-500 text-shadow-2xs'>No Data</h2>
  ) :(
<div className='grid  grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-9 mt-10'>
    {
    filtered.map((fData, index) =>{
     return <Card key={index} fData={fData} data={data} setData={setData}></Card>
    }
       
      )
  }
</div>
  )
}

            </div>

  );
};

export default IssueManagement;