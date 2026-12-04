import React, { useEffect, useState } from 'react'
import { HomeDown } from './HomeDown'
import axios from 'axios'

 const HomePage = ({sideNavbar}) => {
 const [videos,setVideo] =useState([])

   
useEffect(() => {

  const homepageReload=async()=>{
  
   try{
     const response=await axios.get('/api/v1/videos/')
     setVideo(response.data.data.AllVideo)
     
        
  }catch(err){

   alert("error while fetching video")
 
  }
}
  homepageReload();
}, [HomePage]);


  return (
<div className={`grid gap-x-2 bg-[#181818] pr-5 gap-y-2 ${sideNavbar ? 'grid-cols-3' : 'grid-cols-4'}`}>
  
 { videos.map((video)=>(
     <HomeDown sideNavbar={sideNavbar} key={video._id} video={video} />
  ))
 }
  
</div>
  )
}
export default HomePage
