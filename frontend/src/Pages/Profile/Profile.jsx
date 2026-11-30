import React from 'react'
import { SideNav } from '../../componets/SideNavbar/SideNav'
import {ChevronRight} from 'lucide-react'
import ProfileVideoCard from '../../componets/ProfileVideoCard/ProfileVideoCard'

export const Profile = ({sideNavbar}) => {
 
  return (
    <div className='flex flex-row gap-4 w-full h-full bg-[#181818] text-white '>
       
      <SideNav sideNavbar={sideNavbar}/>
       
       <div className={`${sideNavbar?'w-300':'w-377 pl-4'} flex-1 min-w-0 overflow-y-auto overflow-x-hidden`}>
          <div className='m-4 flex flex-row gap-4'>
            <div>
              <img src="https://images.pexels.com/photos/16830794/pexels-photo-16830794.jpeg" alt="" className='h-50 w-50 rounded-full' />
            </div>
            <div className='flex flex-col gap-3 mt-6'>
              <h1>User 1</h1>
              <div className='flex flex-row gap-2'>
                <h2>@user1</h2>
                <h2>subscriber</h2>
                <h2>3 video</h2>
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
              <ProfileVideoCard/>
               <ProfileVideoCard/>
                <ProfileVideoCard/>
                 <ProfileVideoCard/>
                  <ProfileVideoCard/>
                   <ProfileVideoCard/>
          </div>
          
       </div>
    </div>
  )
}
