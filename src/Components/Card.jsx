import React from 'react';

const Card = ({fData, setData, data}) => {
//  console.log(data)
  const handleClick = () => {
    console.log('card clicked')
    const currentData = data.find(elem => elem.ticketId=== fData.ticketId)
    const restData = data.filter(elem => elem.ticketId !== fData.ticketId)
    if(currentData.status === "Pending"){
      currentData.status = "Submitted"
    } else if (currentData.status === "Submitted"){
      currentData.status = "Reviewed"
    }
    // console.log(currentData, restData)
    setData([currentData, ...restData])
  }
  return (
 <div>
   <div onClick={handleClick} className='shadow-md rounded-md cursor-pointer bg-slate-100 p-5 h-[250px]'>
  <img className='w-[80px] h-[80px] rounded-full' src={fData.userImg} alt="" />
  <div className='flex justify-between'>
    <h2 className='font-bold'>{fData.requestedBy}</h2>
<div>
      <span className={`font-semibold py-1 px-2 shadow rounded-md mr-2 ${fData.priority === "High" ? "text-red-500 bg-red-100" : fData.priority === "Medium" ? "text-yellow-500 bg-yellow-100" : "text-green-500 bg-green-100"}`}>{fData.priority}</span>

    <span className={`font-semibold py-1 px-2 shadow rounded-md mr-2 ${fData.status === "Pending" ? "text-red-500 bg-red-100" : fData.status === "Submitted" ? "text-yellow-500 bg-yellow-100" : "text-green-500 bg-green-100"}`}>{fData.status}</span>
</div>
  </div>
  <p className='text-[26px] font-semibold'>{fData.subject}</p>
  <p className='text-[17px] text-slate-700'>{fData.description}</p>
 </div>
</div>
  );
};

export default Card;