import React from 'react'
import { useNavigate } from 'react-router-dom'

export const HomeDown = ({sideNavbar}) => {
  
  const navigate=useNavigate()

  return (
    <div onClick={()=>navigate('/video')} className={`bg-cyan-700 h-65 mt-2 cursor-pointer rounded-2xl ml-4 ${sideNavbar ? 'w-99':'w-92'} `}>

    </div>
  )
}
