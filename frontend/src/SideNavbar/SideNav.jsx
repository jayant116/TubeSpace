import React from 'react'
import { 
  Menu,
  Search,
  Home,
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
export const SideNav = ({sideNavbar}) => {
  return (
    
    <div className={ `bg-black h-full w-50 shrink-0 overflow-y-auto [&::-webkit-scrollbar]:hidden  ${sideNavbar ? "block" : "hidden"}`}>

      <div className='text-white '>
        <div className='ml-4 pt-4 flex flex-col gap-3  '>
          <div className='flex gap-3 hove'>
            <House  />
            <div>Home</div>
          </div>
    
          <div className='flex gap-3 '>
            < Clapperboard/>
            <div >Short</div>
          </div>

          <div className='flex gap-3 '>
            < Clapperboard/>
            <div >Subscription</div>
          </div>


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
          </div>


         </div>
        
      
      </div>
    </div>
  )
}
