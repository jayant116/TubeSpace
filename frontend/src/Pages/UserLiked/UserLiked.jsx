import React, { useEffect, useState } from 'react'
import { SideNav } from '../../componets/SideNavbar/SideNav'
import { LikedVideoCard } from './LikedVideoCard'
import axios from 'axios'

export const UserLiked = ({sideNavbar}) => {

   
   const [video , Setvideos] =useState([])
   const [refresh, Setrefresh] = useState(true)
   const [recentlikedvideo,setRecentlikedvideo]=useState(null)
   const [currentUser,setCurrentuser]=useState(null) 

   useEffect(()=>{


    const LikedvideoHandler=async()=>{

      try {
         
        const response =await axios.get('/api/v1/like/getLikedVideos')

        Setvideos(response.data.data)
        console.log(response.data.data)

      } catch (error) {
        
        console.log(error)
      }

    }

   LikedvideoHandler()
    

   },[])


   useEffect(()=>{
      try {
          const topVideo = video.find((item) => item.video != null);

    setRecentlikedvideo(topVideo || null);
    } catch (error) {
        console.log(error)
    }
   })

   
  useEffect(()=>{

     const currentUser=async()=>{
         try {
            const response =await axios.get('/api/v1/users/getCurrentUser')
               setCurrentuser(response.data.data)
         } catch (error) { 
            console.log(error)
         }
     }
      currentUser()

  },[])



  return (
    
    <div className='h-full w-full flex flex-row text-white bg-[#181818]'>
    <SideNav sideNavbar={sideNavbar}/>
    <div className=' h-full w-full flex flex-row'>
        <div className='h-full w-100  pl-2.5'>
             <div className='h-full w-full pt-3'>
                <div className=' h-70 w-55 ml-18 object-cover'>
                    
                     <img src={recentlikedvideo?.video?.thumbnail} alt="" className='h-full w-full object-cover rounded-2xl' />
                </div>
                <div className='flex flex-col gap-2 pl-5 mt-5'>
                <h1 >
                    liked videos
                </h1>
                <h1 className='mt-4'>
                    {currentUser?.username}
                </h1>
                <h1>
                    247 videos liked
                </h1>
                </div>
             </div>
        </div> 
      <div className='flex-1 min-w-0 overflow-y-auto hide-scrollbar'>
    <h1 className='text-white text-3xl p-5'>
       Videos 
    </h1>
    <div className='w-full h-full pl-3  flex flex-col gap-3'>

        {
            video.filter((Likedvid)=> Likedvid.video!=null)
            .map((Likedvid)=>(
                 <LikedVideoCard key={Likedvid._id} Likedvid={Likedvid}/>
            ))
        }
        

    </div>
</div>
    </div>
    </div>
  )
}
