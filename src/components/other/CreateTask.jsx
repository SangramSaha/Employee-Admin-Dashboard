import React, { useState } from 'react';
import { useContext } from 'react';
import { AuthContext } from '../../context/AuthProvider';
const CreateTask = () => {
  const [userData,setUserData] = useContext(AuthContext);
  const [taskTitle, settaskTitle] = useState('');
  const [date, setDate] = useState('');
  const [assignTo, setAssignTo] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
const submitHandler = (e) => {
  e.preventDefault();

  const newTask = {
    id: Date.now(),  
    taskTitle,
    date,
    assignTo,
    category,
    description,
    active: true,
    completed: false,
    failed: false,
    newTask: true
  };

  const updatedEmployees = userData.employees.map(emp => {
    if (emp.name === assignTo) {
      return {
        ...emp,
        tasks: [...(emp.tasks || []), newTask],
        taskNumbers: {
          ...emp.taskNumbers,
          newTask: emp.taskNumbers.newTask + 1,
          active: emp.taskNumbers.active + 1,
        }
      };
    }
    return emp;
  });

  setUserData({
    ...userData,
    employees: updatedEmployees,
  });

  // Clear form
  settaskTitle('');
  setDate('');
  setAssignTo('');
  setCategory('');
  setDescription('');
};


  return (
    <div className='p-5 bg-[#1c1c1c] mt-7 rounded'>
      <form
        onSubmit={submitHandler}
        className='flex flex-wrap w-full items-start justify-between'
      >
        <div className='w-1/2'>
          <div>
            <h3 className='text-white text-sm mb-0.5'>Task Title</h3>
            <input
              value={taskTitle}
              onChange={(e) => settaskTitle(e.target.value)}
              type='text'
              placeholder='make a ui design'
              className='text-sm py-1 px-2 rounded outline-none bg-transparent border border-gray-400'
            />
          </div>

          <div>
            <h3 className='text-white'>Date</h3>
            <input
              value={date}
              onChange={(e) => setDate(e.target.value)}
              type='date'
              className='text-sm py-1 px-2 rounded outline-none bg-transparent border border-gray-400'
            />
          </div>

          <div>
            <h3 className='text-white'>Assign to</h3>
            <input
              value={assignTo}
              onChange={(e) => setAssignTo(e.target.value)}
              type='text'
              placeholder='employee name'
              className='text-sm py-1 px-2 rounded outline-none bg-transparent border border-gray-400'
            />
          </div>

          <div>
            <h3 className='text-white'>Category</h3>
            <input
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              type='text'
              placeholder='design,dev,etc'
              className='text-sm py-1 px-2 rounded outline-none bg-transparent border border-gray-400'
            />
          </div>
        </div>

        <div className='w-1/2 flex flex-col items-start'>
          <h3 className='text-white'>Description</h3>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className='w-full h-44 text-sm py-2 px-4 rounded outline-none bg-transparent border border-gray-400'
          />
          <button
            type='submit'
            className='mt-6 px-5 w-full py-3 bg-emerald-400 hover:bg-emerald-600 rounded-full text-sm'
          >
            Create Task
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateTask;
