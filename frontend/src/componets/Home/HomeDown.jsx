import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Play } from "lucide-react";



export const HomeDown = ({sideNavbar,video}) => {
  
  const navigate=useNavigate()

 

  return (
    <div onClick={()=>navigate(`/video/${video._id}`)} className={` h-70 mt-2 object-cover flex justify-center flex-col overflow-hidden cursor-pointer text-white rounded-2xl p-2 pl-3.5 ${sideNavbar ? 'w-99':'w-92'} hover:bg-amber-900 transition-colors duration-300 ease-in-out hover:text-white`}>
       <div>
        <img src={video.thumbnail} alt="" className={`h-48 w-85 rounded-2xl mt-1.5 ${sideNavbar ? 'w-90':'w-85'}`}/>
       </div>
       <div className='flex flex-row gap-2 '>
        <div className=' object-cover'><img src="https://images.pexels.com/photos/11730636/pexels-photo-11730636.jpeg" alt="" className='h-10 w-10 rounded-full  mt-2' /></div>
        <div className=' mt-1.5'><h1>this is the demo</h1></div>
       </div>
       <div className='flex flex-row gap-2 pl-10'>
        <div><h2>shashCode</h2></div>
        <div className='flex flex-row gap-1.5 '>
          <Play size={16} className='mt-1'/>
          <div>1.7k</div>
        </div>
        
       </div>
    </div>
  )
}
