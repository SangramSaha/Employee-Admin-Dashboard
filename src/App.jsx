import React, { use, useContext, useEffect,useState } from 'react';
import Login from './components/Auth/Login';
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard';
import AdminDashboard from './components/Dashboard/AdminDashboard';
import { AuthContext } from './context/AuthProvider.jsx';
import { data } from 'framer-motion/m';

const App = () => {

  const [userData,setUserData] = useContext(AuthContext);   // ✅ MOVE THIS TO TOP
  const [user, setUser] = React.useState(null);
  const [LoggedInUserData,setLoggedInUserData] = useState(null)
useEffect(() => {
  const loggedInUser = localStorage.getItem('loggedInUser');
  if (loggedInUser) {
    const userData = JSON.parse(loggedInUser);
    setUser(userData.role);
    setLoggedInUserData(userData.data || null);
  }
}, []);
 
  const handleLogin = (email, password) => {
    if (email === "admin@me.com" && password === "123") {
      setUser('admin');
      localStorage.setItem(
        'loggedInUser',
        JSON.stringify({ role: 'admin',  })
      );
    } else if (userData)
     {
      const employee = userData.employees.find((e) => e.email === email && e.password === password);
      if (employee) {
        setUser('employee');
        setLoggedInUserData(employee);
        localStorage.setItem(
          'loggedInUser',
          JSON.stringify({ role: 'employee', data: employee })
        );
      }
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <>
      {!user && <Login handleLogin={handleLogin} />}
      {user === 'employee' && <EmployeeDashboard changeUser={setUser} data={LoggedInUserData}/>}
      {user === 'admin' && <AdminDashboard changeUser={setUser}/>}
    </>
  );
};

export default App;
