import React, { createContext, useState, useEffect } from 'react';
import { getLocalStorage, setLocalStorage } from '/src/utils/localStorage';

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [userData, setUserData] = useState(null);

  
  useEffect(() => {
    setLocalStorage(); // ensure storage exists
    const { employees } = getLocalStorage();
    setUserData({ employees });
  }, []);

  
  const updateTaskStatus = (employeeName, taskId, status) => {
  setUserData((prev) => {
    const updated = { ...prev };

    updated.employees = updated.employees.map((emp) => {
      if (emp.name !== employeeName) return emp;

      
      emp.tasks = emp.tasks.map((task) => {
        if (task.id !== taskId) return task;

        return {
          ...task,
          newTask: status === "new",
          active: status === "active",
          completed: status === "completed",
          failed: status === "failed",
        };
      });

      // ⭐ Recalculate counts (always correct)
      emp.taskNumbers = {
        newTask: emp.tasks.filter((t) => t.newTask).length,
        active: emp.tasks.filter((t) => t.active).length,
        completed: emp.tasks.filter((t) => t.completed).length,
        failed: emp.tasks.filter((t) => t.failed).length,
      };

      return emp;
    });

    // Save to localStorage
    localStorage.setItem("employees", JSON.stringify(updated.employees));

    return updated;
  });
};


  return (
    <AuthContext.Provider value={[userData, setUserData, updateTaskStatus]}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
