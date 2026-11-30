import React from 'react'

export const RightVideoCard = () => {
  return (
    <div className=' min-h-30 w-full p-2'>
    <div className='flex flex-row gap-3'>

      {/* Image */}
      <div className='w-55 shrink-0'>
        <img
          src="https://images.pexels.com/photos/30671896/pexels-photo-30671896.jpeg"
          alt=""
          className='rounded-2xl h-40 w-full object-cover'
        />
      </div>

      {/* Details */}
      <div className='flex flex-col flex-1 min-w-0 mt-4 gap-2 mr-2'>

        <h1 className='text-white'>
          This is the first match of IPL
        </h1>

        <h1 className='mt-2'>Cricket</h1>

        <div className='flex flex-row flex-wrap gap-3 text-sm'>
          <h1>136k Views</h1>
          <h1>1 day ago</h1>
        </div>

      </div>

    </div>
  </div>
  )
}
