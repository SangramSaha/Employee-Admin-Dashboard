import React from 'react'

const Login = ({handleLogin}) => {
    const[email,setEmail]=React.useState('');
    const[password,setPassword]=React.useState('');
    const submitHandler=(e)=>{
        e.preventDefault();
        handleLogin(email,password);
        setEmail('');
        setPassword('');    
    }
  return (
    <div className='flex h-screen w-screen items-center justify-center'>
        <div className='border-2 rounded-xl border-emerald-600 p-20'>
            <form onSubmit={(e)=>{
                submitHandler(e)
            }} className='flex flex-col items-center justify-center'>
                <input 
                value={email}
                onChange={(e)=>{
                    setEmail(e.target.value)
                }} type="email" placeholder='Enter your email' className='text-white outline-none border-2 bg-transparent placeholder:text-gray-400 border-emerald-600 py-3 text-xl px-5 rounded-full'/>
                <br />
                <input
                value={password}
                onChange={(e)=>{
                    setPassword(e.target.value)
                 }} type="password" placeholder='Password' className='text-white outline-none border-2 bg-transparent placeholder:text-gray-400 border-emerald-600 py-3 text-xl px-5 rounded-full'/>
                <br />
                <button type="submit" className="text-white border-none outline-none placeholder:text-white bg-emerald-600 py-3 text-xl px-5 rounded-full">Login</button>
            </form>

        </div>
      
    </div>
  )
}

export default Login
