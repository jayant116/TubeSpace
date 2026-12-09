import React, { useState } from 'react'
import { ThumbsUp, ThumbsDown } from 'lucide-react'
export const Comment = (comment) => {
    console.log(comment)
  
  return (
    <div className=' w-full h-28 flex flex-row gap-4 text-white'>
       <div className='object-cover'>
        <img src={comment.comment.owner.avatar} alt="" className='h-10 w-10 rounded-4xl' />
        </div>
        <div className='flex flex-col gap-2'>
            <div className='flex flex-row gap-3'>
                <div>{comment.comment.owner.username}</div>
               <div>2024</div>
            </div>
            <div>
                <h2>{comment.comment.content}</h2>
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
