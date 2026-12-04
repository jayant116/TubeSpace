import React from 'react'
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

export const SideNav = ({sideNavbar}) => {
   
    const navigate = useNavigate();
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
            <div>YourChannel</div>
          </div>
          <div  className='flex gap-2'>
              <History/>
            <div>History</div>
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
            <div>Liked videos</div>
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
              < SubscriptionHome/>
               < SubscriptionHome/>
                < SubscriptionHome/>
                 < SubscriptionHome/> 

          </div>


         </div>
        
      
      </div>
    </div>
  )
}
