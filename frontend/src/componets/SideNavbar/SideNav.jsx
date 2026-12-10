import React, { useEffect } from 'react'
import { 
  House,
  Clapperboard,
  ChevronRight,
  UserRound,
  ThumbsUp,
  CirclePlay,
  Clock,
  ListVideo,
  History,
  Scissors


} from "lucide-react";
import { useNavigate } from 'react-router-dom';
import { SubscriptionHome } from '../Subscription/SubscriptionHome';
import { useState } from 'react';
import axios from 'axios';

export const SideNav = ({sideNavbar,toggle}) => {
   
    const navigate = useNavigate();
    
    const [subscription,setSubscription]=useState([])
     
    useEffect(()=>{

      const HandelSubscription=async()=>{
         
        
        try{

          const response = await axios.get('/api/v1/subscription/getSubscribedChannels')

          setSubscription(response.data.data)
          console.log(response.data.data)
        }catch(error){
          
          console.log('error in sidenav subscription',error)
        }

 

      }
     

     HandelSubscription()




    },[toggle])

   



  return (
    
   <div className={`bg-[#181818] h-full w-73 shrink-0 overflow-y-auto ${sideNavbar ? "block" : "hidden"} `}>

      <div className='text-white '>
        <div className='ml-4 pt-4 flex flex-col gap-3  '>
          <div className='flex gap-3 hove'>
            <House  />
            <div onClick={()=>navigate('/')} className='cursor-pointer'>Home</div>
          </div>
    
          <div className='flex gap-3 '>
            < Clapperboard/>
            <div >Short</div>
          </div>

          {/* <div className='flex gap-3 '>
            < Clapperboard/>
            <div >Subscription</div>
          </div> */}


          <div className="w-full border-b border-gray-700"></div>
        </div >
        <div className='ml-4 pt-4 flex flex-col gap-3'>
          <div className='flex gap-2'>
             <div>You</div>
             <ChevronRight/>
          </div >
          <div  className='flex gap-2'>
             <UserRound />
            <div className='cursor-pointer' onClick={()=>navigate('/profile')}>YourChannel</div>
          </div>
          <div  className='flex gap-2'>
              <History/>
            <div className='cursor-pointer' onClick={()=>navigate('/watchhistory')}>History</div>
          </div>
           <div  className='flex gap-2'>
               <ListVideo/>
            <div>Playlists</div>
          </div>
          <div  className='flex gap-2'>
               <Clock/>
            <div>Watch later</div>
          </div>
          <div  className='flex gap-2'>
                <ThumbsUp/>
            <div className='cursor-pointer' onClick={()=>navigate('/liked')}>Liked videos</div>
          </div>
           <div  className='flex gap-2'>
               <CirclePlay/>
            <div>Your videos</div>
          </div>
          <div  className='flex gap-2'>
               <Scissors />
            <div>Your clips</div>
          </div>
         
          <div className="w-full border-b border-gray-700"></div>

        </div>
         <div className='ml-4 pt-4 flex flex-col gap-3 cursor-pointer'>
           <div  className='flex gap-2'>
            <div>Subscription</div>
            <ChevronRight/>
          </div>
          <div className=' mt-1 w-55'>
           
            {
              subscription.map((subs)=>{
                return(
                < SubscriptionHome key={subs._id} subs={subs}/>
              )})
            }
          
             
                

          </div>


         </div>
        
      
      </div>
    </div>
  )
}
