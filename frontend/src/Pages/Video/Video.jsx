import React from 'react'
import { ThumbsUp, ThumbsDown } from 'lucide-react'
import { Comment } from '../../componets/comment/Comment'
import { RightVideoCard } from '../../componets/RightVideoCard/RightVideoCard'
import { SideNav } from '../../componets/SideNavbar/SideNav'

export const Video = ({sideNavbar}) => {

  console.log(sideNavbar)
  return (
    <div className='flex flex-row h-full w-full overflow-hidden bg-[#181818] '>
      <SideNav className='h-full w-30' sideNavbar={sideNavbar} />
    <div
  className={`h-full shrink-0 hide-scrollbar overflow-y-auto m-2 ${
    sideNavbar ? "w-3xl" : "w-5xl"
  }`}
>
     <div className=' h-120 w-full '>
       <video src="https://www.pexels.com/download/video/34279733/" className='w-full h-full object-cover rounded-2xl' autoPlay loop  playsInline controls></video>
     </div>
     <div className='bg-[#181818] min-h-100 w-full'>
      <div className='h-20 w-full '>
        <div className='flex flex-col gap-3'>
         <div className='text-white'>
           <h1>JavaScripts for Beginners</h1>
         </div>
         <div className='flex flex-row gap-3 text-white'>
            <div><img src="https://media.istockphoto.com/id/1292435524/photo/mother-and-daughter-having-fun-at-the-park.jpg?b=1&s=612x612&w=0&k=20&c=gvWVJHnAI0zQKH3hahOZXhas6XFs7S1RH6-JYscpFzU=" alt="" className='h-10 w-10 rounded-4xl'/></div>
            <div>
                <div>
                   Demo
                </div>
                <div>
                   5.5k subscriber
                </div>
            </div>
            <div className='h-10 w-24 rounded-3xl bg-white text-center justify-center pt-2 text-black'>
                <button >Subscribe</button>
            </div>
            <div className='text-white ml-auto mr-7 mb-2'>
                            
                <div className="flex items-center bg-[#272727] rounded-full h-12 w-fit px-5 gap-5 text-white">

                <div className="flex items-center gap-2 cursor-pointer">
                    <ThumbsUp size={25} strokeWidth={2} />
                    <span className="text-sm font-medium">22</span>
                </div>

                <div className="h-7 w-px bg-gray-500"></div>

                <div className="cursor-pointer">
                    <ThumbsDown size={25} strokeWidth={2} />
                </div>

                </div>

            </div>
         </div>
         </div>
      </div>
      <div className=' bg-mauve-800 rounded-2xl text-white'  >
      <div className='flex flex-col gap-1.5 m-3'>

        <h1>2026-11-29</h1>
        <h1>this is coll</h1>
      </div>
      </div>
      <div className='flex flex-col gap-2'>
      <div className='flex flex-row gap-2 text-white'>
        <h1>1</h1>
        <h1>Comments</h1>
      </div>
      <div className='flex flex-row gap-2 text-white '>
        <div className='object-cover '>
         <img src="https://media.istockphoto.com/id/1331236352/photo/women-choosing-jewelry-from-jewelry-shop.jpg?b=1&s=612x612&w=0&k=20&c=80-tfM15gzGuQjWYQkJJgQH8LGga_jKkQbeONp85x20=" alt="" className='h-10 w-10  rounded-4xl' />
         </div>
         <div className='flex flex-col gap-2'>
         <input type="text" placeholder='Add a Comment...' className='h-7 w-full border-none outline-none focus:outline-none focus:ring-0'/>
         <div className='border w-full h-0 border-[#3F3F3F]'></div>  
         </div>
      </div>
      </div>
      <div className='flex flex-row w-full'>
      <div className='flex flex-row gap-3 ml-auto mr-15'>
        <div  className='h-10 w-24 rounded-3xl bg-white text-center justify-center pt-2 text-black' ><button>Cancel</button></div>
        <div  className='h-10 w-24 rounded-3xl bg-white text-center justify-center pt-2 text-black' ><button>Comment</button></div>
      </div>
    </div>
    <div className='w-full  min-h-100  flex flex-col gap-4 mt-3'>
      <Comment/>
      <Comment/>
      <Comment/>
      <Comment/>
    </div>
    </div>
    </div>
   
<div className='h-full w-full shrink-0 overflow-y-auto text-white'>

  <RightVideoCard/>
  <RightVideoCard/>
  <RightVideoCard/>
  <RightVideoCard/>
  <RightVideoCard/>
  <RightVideoCard/>


</div>

    </div>
  )
}
