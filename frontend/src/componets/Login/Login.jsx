import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

export const Login = ({setLogin}) => {
  
   const [password,setPassword]=useState("")
   const [username,setUsername]=useState("")
    
   const [loading,setLoading] =useState(false)

   const handleLogin=async ()=>{
     if(!username || !password)
     {
      alert('all fields are required')
      return;
     }
   
    try{
       
      setLoading(true)

      
      const uploadVideo= await axios.post('/api/v1/users/login',{ username, password },{withCredentials:true})

       console.log("Upload successful:", uploadVideo.data);

       alert('login successfull')
       navigate('/')
    }catch(err){
      alert(
    err.response?.data?.message ||
    err.response?.data?.error ||
    err.message ||
    "Login failed"
  );
    }finally{
    
    setLoading(false)
    }

  }
   const navigate=useNavigate()

  function handleCancelAuthentication()
  {
     setLogin((prev)=>!prev)
  }
  return (
    
        <div className='flex h-full w-full items-center justify-center '>
          <div className='h-100 w-110 bg-slate-700 border-2 border-stone-400 text-white'>
            <div className='w-full h-min-0 flex flex-row gap-2 justify-center mt-7'>
              
              <div className='object-cover h-10 w-10'>
              <img src="/youtube-logo.png" alt="" className='h-full w-full object-contain' />
              </div>
              <div className='mt-2'>Login</div>
              
            </div>
            <div className='w-full h-min-0 flex flex-col gap-5 items-center mt-10'>
            <input type="text" placeholder='UserName' value={username} onChange={(e)=>setUsername(e.target.value)} className='w-70 bg-transparent border border-gray-500 
                  rounded-lg p-2 text-white outline-none resize-none
                  focus:border-blue-500' />
              
            <input type="password" placeholder='password' value={password} onChange={(e)=>setPassword(e.target.value)} className='w-70 bg-transparent border border-gray-500 
                  rounded-lg p-2 text-white outline-none resize-none
                  focus:border-blue-500'/>
            </div>

      

          <div className='flex justify-center gap-3 mt-6'>

            <button onClick={handleLogin} className='bg-[#303030] text-white font-semibold px-6 py-2 rounded-full hover:bg-white hover:text-black transition cursor-pointer 
             '>
              Login
            </button>

            <button
              onClick={() => {navigate('/signup');handleCancelAuthentication();}}
              className='bg-[#303030] text-white font-semibold px-6 py-2 rounded-full  hover:bg-white hover:text-black transition cursor-pointer'
            >
              SignUP
            </button>
            <button onClick={handleCancelAuthentication} className='bg-[#303030] text-white font-semibold px-6 py-2 rounded-full hover:bg-white hover:text-black transition cursor-pointer'>
              Cancel
            </button>

          </div>

          </div>
        </div>

  )
}
