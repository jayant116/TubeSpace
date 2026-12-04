import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Play } from "lucide-react";
import axios from 'axios';



export const HomeDown = ({sideNavbar,video}) => {
  
  const navigate=useNavigate()

  const [ownerdetails,setOwner] =useState({})
   
  useEffect(()=>{

   const handelOwner=async()=>{
        try{

          const response=await axios(`/api/v1/users/getuser/${video.owner}`)

          setOwner(response.data.data)

        }catch(error){
          console.log("error while fetching owner in home Div",err)
        }
   }
    
   handelOwner()

  },[video.owner])
 
  return (
    <div onClick={()=>navigate(`/video/${video._id}`)} className={` h-70 mt-2 object-cover flex justify-center flex-col overflow-hidden cursor-pointer text-white rounded-2xl p-2 pl-3.5 ${sideNavbar ? 'w-99':'w-92'} hover:bg-[#272727] transition-colors duration-300 ease-in-out hover:text-white`}>
       <div>
        <img src={video.thumbnail} alt="" className={`h-48 w-85 rounded-2xl mt-1.5 ${sideNavbar ? 'w-90':'w-85'}`}/>
       </div>
       <div className='flex flex-row gap-2 '>
        <div className=' object-cover'><img src={ownerdetails.avatar} alt="" className='h-10 w-10 rounded-full  mt-2' /></div>
        <div className=' mt-1.5'><h1>{video.title}</h1></div>
       </div>
       <div className='flex flex-row gap-2 pl-10'>
        <div><h2>{ownerdetails?.fullName} 1</h2></div>
        <div className='flex flex-row gap-1.5 '>
          <Play size={16} className='mt-1'/>
          <div>
             {video.views >= 1000
          ? `${(video.views / 1000).toFixed(1)}K`
          : `${video.views} views`}
          </div>
        </div>
        
       </div>
    </div>
  )
}
