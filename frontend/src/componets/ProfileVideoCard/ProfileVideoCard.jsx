import React from 'react'
import { useNavigate } from 'react-router-dom'

const ProfileVideoCard = ({video}) => {

    const navigate=useNavigate();

  console.log(video)
  return (
    <div className='h-58 w-70 m-3 cursor-pointer' onClick={()=>navigate(`/video/${video._id}`)}>
        <div className=''>
           <img src={video.thumbnail} alt=""  className='rounded-2xl h-47 w-full object-cover' />
        </div>
        <div className='pl-1'>
          <h1>{video.description}</h1>
          <h3>{video.createdAt}</h3>
        </div>
    </div>
  )
}

export  default ProfileVideoCard