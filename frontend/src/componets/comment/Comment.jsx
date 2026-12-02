import React, { useState } from 'react'
import { ThumbsUp, ThumbsDown } from 'lucide-react'
export const Comment = () => {

  const [comment,setComment]=useState()
  

  return (
    <div className=' w-full h-28 flex flex-row gap-4 text-white'>
       <div className='object-cover'>
        <img src="https://media.istockphoto.com/id/1432240580/photo/html-website-code-interface-on-laptop-3d-illustration-computer.jpg?b=1&s=612x612&w=0&k=20&c=O6IWpnceT6UJQoCbj_taVZs8M71yTrXM4SfHMsKoGbk=" alt="" className='h-10 w-10 rounded-4xl' />
        </div>
        <div className='flex flex-col gap-2'>
            <div className='flex flex-row gap-3'>
                <div> @jayant</div>
               <div>2024</div>
            </div>
            <div>
                <h2>this is the best </h2>
            </div>
            <div className='flex flex-row gap-4'>
                <div className="flex items-center gap-2 cursor-pointer">
                    <ThumbsUp size={20} strokeWidth={2} />
                   </div> 
                
                  <div className="cursor-pointer mt-1.5">
                    <ThumbsDown size={20} strokeWidth={2} />
                </div>
              </div>
            </div>
        </div>
    

  )
}
