import React from 'react';

const Countbox = ({data}) => {
  // console.log(data)

  const PendingData = data.filter(element => element.status === "Pending")
  const SubmittedData = data.filter(element => element.status === "Submitted")
  const ReviewedData = data.filter(element => element.status === "Reviewed")
  // console.log({PendingData, SubmittedData, ReviewedData})
  return (
  
              <div className="grid  grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10 ">
        <div className="rounded-md p-7 text-white h-[150px] bg-gray-600 flex flex-col items-center"
        >
          <h2 className="font-bold text-[35px]">Pending</h2>
          <p className="font-semibold text-[26px]">{PendingData.length}</p>
        </div>
        <div
          className="rounded-md p-7 text-white h-[150px] bg-red-600 flex flex-col items-center"
        >
          <h2 className="font-bold text-[35px]">Submitted</h2>
          <p className="font-semibold text-[26px]">{SubmittedData.length}</p>
        </div>
        <div
          className="rounded-md p-7 text-white h-[150px] bg-teal-600 flex flex-col items-center"
        >
          <h2 className="font-bold text-[35px]">Reviewed</h2>
          <p className="font-semibold text-[26px]">{ReviewedData.length}</p>
        </div>
      </div>
  );
};

export default Countbox;