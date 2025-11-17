import React from 'react';

const CompleteTask = ({ data }) => {
  return (
    <div className="shrink-0 h-[230px] w-[300px] p-5 bg-green-400 rounded-xl shadow-lg">

      <div className="flex justify-between items-center mb-4">
        <span className="bg-green-800 text-white px-3 py-1 rounded-md text-sm font-semibold">
          {data.category}
        </span>
        <span className="text-sm font-medium text-gray-700">
          {data.date}
        </span>
      </div>

      <h2 className="text-xl font-bold text-gray-900">{data.title}</h2>

      <p className="mt-3 text-sm text-gray-900 leading-relaxed">
        {data.description}
      </p>
<div className='mt-6'>
                <button className='w-full bg-green-600 rounded font-medium py-1 px-2 text-xs'>Complete</button>
            </div>
    </div>
  );
};

export default CompleteTask;
