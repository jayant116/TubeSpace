import React from 'react'
import { SideNav } from '../../componets/SideNavbar/SideNav'
import {ChevronRight} from 'lucide-react'
import ProfileVideoCard from '../../componets/ProfileVideoCard/ProfileVideoCard'
import { useEffect } from 'react'
import { useState } from 'react'
import axios from 'axios'

export const Profile = ({sideNavbar}) => {

  const [uservideo,Setuservideo]=useState([])
  const [userdetails,Userdetails]=useState({})
  const [dashboard,setDashboard]=useState({})

  //get all video

     useEffect(()=>{

    const ProfileHandler=async()=>{

      try {
        const response= await axios.get('/api/v1/users/getCurrentUser');

        Userdetails(response.data.data)
      } catch (error) {
        
        console.log(error);
      }


    }
     
     ProfileHandler();

     },[])


  //get user

     useEffect(()=>{

    const ProfileHandler2=async()=>{

      try {
        const response= await axios.get('/api/v1/Dashboard/ChannelVideos');

        Setuservideo(response.data.data)
      } catch (error) {
        
        console.log(error);
      }


    }
     
     ProfileHandler2();

     },[])

     //get dashboard details

      useEffect(()=>{

    const ProfileHandler3=async()=>{

      try {
        const response= await axios.get('/api/v1/Dashboard/ChannelStats');

        setDashboard(response.data.data)
      } catch (error) {
        
        console.log(error);
      }


    }
     
     ProfileHandler3();

     },[])

 
  return (
    <div className='flex flex-row gap-4 w-full  h-screenl bg-[#181818] text-white '>
       
      <SideNav sideNavbar={sideNavbar}/>
       
       <div className={`${sideNavbar?'w-300':'w-377 pl-4'} flex-1 min-w-0 overflow-y-auto overflow-x-hidden hide-scrollbar pt-16`}>
          <div className='m-4 flex flex-row gap-4'>
            <div>
              <img src={userdetails.avatar} alt="" className='h-50 w-50 rounded-full' />
            </div>
            <div className='flex flex-col gap-3 mt-6'>
              <h1>{userdetails.fullName}</h1>
              <div className='flex flex-row gap-2'>
                <h2>{userdetails.username}</h2>
                <h2>{dashboard.totalSubscriber1} subscriber</h2>
                <h2>{dashboard.totalVideo} video</h2>
              </div>
              <div className='h-10 w-30 bg-white rounded-2xl text-black flex justify-center mt-3 ml-2'>
                <button>Subscribe</button>
              </div>
         
            </div>
          </div>
           <div className='m-4 mt-15 ml-8 flex flex-row gap-2 h-8 w-25 bg-taupe-900  rounded-2xl  justify-center'><h1>Videos</h1> <div className='mt-0.5'><ChevronRight/></div></div>
          <div className='w-full border-amber-400 border '>
           
          </div>

          <div className={`grid ${sideNavbar?'grid-cols-4':'grid-cols-5'} gap-4 p-4 `}>

            {
              uservideo.map((video)=>(
                <ProfileVideoCard key={video._id} video={video}/>
              ))
            }

          </div>
          
       </div>
    </div>
  )
}
