import React from 'react';

const AcceptTask = ({ data, updateTaskStatus, empName }) => {
  
  return (
    <div className="shrink-0 h-[230px] w-[300px] p-5 bg-yellow-400 rounded-xl shadow-lg">

      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <span className="bg-red-600 text-white px-3 py-1 rounded-md text-sm font-semibold">
          {data.category}
        </span>
        <span className="text-sm font-medium text-gray-700">
          {data.date}
        </span>
      </div>

      {/* Title */}
      <h2 className="text-xl font-bold text-gray-900">{data.title}</h2>

      {/* Description */}
      <p className="mt-3 text-sm text-gray-800 leading-relaxed">
        {data.description}
      </p>

      {/* Buttons */}
      <div className="mt-5 flex gap-3">
        <button onClick={() => updateTaskStatus(empName, data.id, "completed")} className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg text-sm font-medium">
          Completed
        </button>

        <button  onClick={() => updateTaskStatus(empName, data.id, "failed")} className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg text-sm font-medium">
          Failed
        </button>
      </div>

    </div>
  );
};

export default AcceptTask;
