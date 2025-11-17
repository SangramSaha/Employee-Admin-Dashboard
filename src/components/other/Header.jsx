import React from 'react'
import { useState } from 'react';
const Header = (props) => {
  //const [username, setusername] = useState('');
 // if(!data) {
 //   setusername('Admin')
 // }else{
  //  setusername(data.name)
  //}
  const logOutUser = () => {
    localStorage.removeItem('loggedInUser');
    props.changeUser(null);
    //window.location.reload();
  }
  const username = props.data ? props.data.name : 'Admin';
  return (
    <div className='text-white flex items-end justify-between'>
      <h1 className='text-2xl font-medium'> HELLO <br/><span className='text-3xl font-semibold'>{username}</span> </h1>
      <button onClick={logOutUser}  className='bg-red-500 text-white px-5 py-2 rounded-small text-lg font-medium'>  Log Out </button>
    </div>
  )
}

export default Header
