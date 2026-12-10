import React from 'react'
import { MoreVertical } from 'lucide-react'

export const LikedVideoCard = ({Likedvid}) => {
  console.log("this",Likedvid)
  return (
    <div className='flex gap-4 w-full p-3 hover:bg-[#272727] rounded-xl cursor-pointer group'>

      {/* Thumbnail */}
      <div className='w-64 h-36 shrink-0 rounded-xl overflow-hidden'>
        <img
          src={Likedvid.video.thumbnail}
          className='w-full h-full object-cover'
          alt="thumbnail"
        />
      </div>

      {/* Details */}
      <div className='flex justify-between flex-1'>

        <div>
          {/* Title */}
          <h2 className='text-white text-lg font-semibold'>
            {Likedvid.video.title}
          </h2>

         
          <p className='text-gray-400 text-sm mt-2'>
            {Likedvid.video.description}
          </p>

      
          <p className='text-gray-400 text-sm mt-1'>
            {Likedvid.video.views} views • {Likedvid.video.createdAt}
          </p>

        </div>

        <MoreVertical className='text-white cursor-pointer opacity-0 group-hover:opacity-100' />

      </div>

    </div>
  )
}