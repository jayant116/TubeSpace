
import React, { useState } from 'react'
import axios from "axios";
import { useNavigate } from 'react-router-dom';
import { SideNav } from '../../componets/SideNavbar/SideNav';
 const SignUp = ({sideNavbar}) => {

  const navigate =useNavigate()

  const [useravatarwithlink,setUseravatarwithlink]=useState("https://media.istockphoto.com/id/2228643901/photo/isolated-cartoon-man-avatar-blue-hoodie-and-goatee.jpg?b=1&s=612x612&w=0&k=20&c=Vk7x_SlOAOEEtXV6V2OOYNtVGs-oCyfjKxu5oq9mFuM=")
  const [fullname,setFullname]=useState("")
  const [username,setUsername]=useState("")
  const [email,setEmail]=useState("")
  const [password,setPassword]=useState("")
  const [useravatar,setUseravatar]=useState(null)
   
  
   const uploadImg=async(e)=>{
        const files=e.target.files
        setUseravatar(files[0])
        const data=new FormData()

        data.append('file',files[0])

        data.append('upload_preset','Tubespace')

          try{
            const response=await axios.post("https://api.cloudinary.com/v1_1/ahhjmyh4/image/upload",data)
            setUseravatarwithlink(response.data?.secure_url)
          }catch(err) {
            console.log(err)
          }

   }
     
   //backend
    
   const SignUpHandler=async()=>{
     
       try{

        const data= new FormData()
         if (!fullname || !username || !email || !password) {
          alert("Please fill in all the required fields.");
          return;
        }
        if(!username)
        {
          alert("please upload avatar")
        }
        data.append('fullName',fullname)
        data.append('avatar',useravatar)
        data.append('username',username)
        data.append('email',email)
        data.append('password',password)
       

        const response= await axios.post('/api/v1/users/register',data)

        alert("Account created successfully!")
        navigate('/')
       }catch(err){
         console.log(err)
         alert("Registration failed. Please try again.")
       }



   }



  return (
    <div className='flex h-full w-full items-center justify-center'>
       
       <div className='flex flex-row h-full w-full' >
       <SideNav sideNavbar={sideNavbar} />
      
       <img src="https://images.pexels.com/photos/11730636/pexels-photo-11730636.jpeg" alt="signup page img error" className='w-full' />
       </div>
      <div className='h-150 w-110 bg-slate-700 border-2 border-stone-400 text-white rounded-lg absolute z-20'>

        {/* Header */}
        <div className='w-full flex flex-row gap-2 justify-center mt-7'>

          <div className='h-10 w-10'>
            <img
              src="/youtube-logo.png"
              alt="YouTube"
              className='h-full w-full object-contain'
            />
          </div>

          <div className='mt-2 text-lg font-semibold'>
            Sign Up
          </div>

        </div>

        {/* Input Fields */}
        <div className='w-full flex flex-col gap-5 items-center mt-10'>

          <input
            type="text"
            placeholder='Full Name'
            value={fullname}
            onChange={(e)=>setFullname(e.target.value)}

            className='w-70 bg-transparent border border-gray-500 rounded-lg p-2 text-white outline-none focus:border-blue-500'
          />

          <input
            type="text"
            placeholder='Username'
            value={username}
            onChange={(e)=>setUsername(e.target.value)}
            className='w-70 bg-transparent border border-gray-500 rounded-lg p-2 text-white outline-none focus:border-blue-500'
          />

          <input
            type="email"
            placeholder='Email'
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            className='w-70 bg-transparent border border-gray-500 rounded-lg p-2 text-white outline-none focus:border-blue-500'
          />

          <input
            type="password"
            placeholder='Password'
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            className='w-70 bg-transparent border border-gray-500 rounded-lg p-2 text-white outline-none focus:border-blue-500'
          />

        </div>
        <div>
        
            <label className="flex flex-col items-center gap-2 cursor-pointer mt-2">
      <div className="w-20 h-20 rounded-full bg-gray-700 flex items-center justify-center text-3xl text-white ">
        <img src={useravatarwithlink} alt="" className='w-full h-full object-cover rounded-full'/>
      </div>

      <span className="text-sm text-pink-500">
        Upload Profile Picture
      </span>

      <input
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e)=>uploadImg(e)}
      />
    </label>

        </div>

        {/* Buttons */}
        <div className='flex justify-center gap-3 mt-7'>

          <button onClick={SignUpHandler} className='bg-[#303030] text-white font-semibold px-6 py-2 rounded-full hover:bg-white hover:text-black transition cursor-pointer'>
            Sign Up
          </button>

          <button 
            onClick={()=>navigate('/')}
          className='bg-[#303030] text-white font-semibold px-6 py-2 rounded-full hover:bg-white hover:text-black transition cursor-pointer'>
            Cancel
          </button>

        </div>

      </div>
    </div>
  )
}

export {SignUp}