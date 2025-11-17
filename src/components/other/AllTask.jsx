import React, { useContext } from 'react';
import { AuthContext } from '../../context/AuthProvider';

const AllTask = () => {
  const [userData, setUserData] = useContext(AuthContext);

  // 🛡 Prevent crash before employees load
 // if (!userData || !userData.employees) {
  //  return <div className="text-white">Loading...</div>;
 // }

  return (
    <div className='bg-[#1c1c1c] p-5 rounded mt-5 flex flex-col gap-4 h-60'>
      
      <div className='bg-red-400 py-2 px-4 flex justify-between rounded'>
        <h2 className='w-1/5'>Employee</h2>
        <h3 className='w-1/5'>New Task</h3>
        <p className='w-1/5'>Active Task</p>
        <p className='w-1/5'>Completed</p>
        <p className='w-1/5'>Failed</p>
      </div>

      <div className='h-[80%] overflow-auto'>
        {userData.employees.map((elem) => (
          <div key={elem.id} className='bg-emerald-400 border-2 mb-2 py-2 px-4 flex justify-between rounded'>
            <h2 className='text-lg font-medium w-1/5 text-white'>{elem.name}</h2>
            <h3 className='text-lg font-medium w-1/5 text-blue-600'>{elem.taskNumbers.newTask}</h3>
            <p className='text-lg font-medium w-1/5 text-yellow-600'>{elem.taskNumbers.active}</p>
            <p className='text-lg font-medium w-1/5 text-green-600'>{elem.taskNumbers.completed}</p>
            <p className='text-lg font-medium w-1/5 text-red-600'>{elem.taskNumbers.failed}</p>
          </div>
        ))}
      </div>

    </div>
  );
};

export default AllTask;
