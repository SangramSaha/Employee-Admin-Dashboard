import React from 'react';
import AcceptTask from './AcceptTask';
import NewTask from './NewTask';
import CompleteTask from './CompleteTask';
import FailedTask from './FailedTask';
import { i } from 'framer-motion/m';
import { AuthContext } from '../../context/AuthProvider';
import { useContext } from 'react';

const TaskList = ({ data }) => {
  const [userData, setUserData, updateTaskStatus] = useContext(AuthContext);

  return (
    <div id="tasklist" className="h-[55%] overflow-x-auto w-full flex items-center justify-start gap-5 flex-nowrap mt-10 p-5">
      {data.tasks.map((task) => {

      
        if (task.newTask) {
          return <NewTask key={task.id} data={task} updateTaskStatus={updateTaskStatus} empName={data.name} />;
        }

       
        if (task.active) {
          return <AcceptTask key={task.id}
   data={task}
   updateTaskStatus={updateTaskStatus}
   empName={data.name} />;
        }

       
        if (task.completed) {
          return <CompleteTask key={task.id} data={task} updateTaskStatus={updateTaskStatus} empName={data.name} />;
        }

        
        if (task.failed) {
          return <FailedTask key={task.id} data={task} updateTaskStatus={updateTaskStatus} empName={data.name} />;
        }

        return null;
      })}
    </div>
  );
};



export default TaskList;
