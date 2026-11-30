import React from 'react'

const ProfileVideoCard = () => {
  return (
    <div className='h-58 w-70 m-3'>
        <div className=''>
           <img src="https://images.pexels.com/photos/9093331/pexels-photo-9093331.jpeg" alt=""  className='rounded-2xl h-47 w-full object-cover' />
        </div>
        <div className='pl-1'>
          <h1>My first video on this channel</h1>
          <h3>created at - 2026</h3>
        </div>
    </div>
  )
}

export  default ProfileVideoCard