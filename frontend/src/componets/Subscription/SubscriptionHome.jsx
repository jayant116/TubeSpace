import React from 'react'




export const SubscriptionHome = ({subs}) => {
  console.log(subs)
  return (
    <div className='h-11 flex flex-row gap-5 pl-1 rounded-xl hover:bg-[#272727] '>
        <div className='object-cover mt-1'><img src="https://images.pexels.com/photos/11443453/pexels-photo-11443453.jpeg" alt="" className='rounded-full h-9 w-9 ' /></div>
        <h1 className='mt-2.5'>{subs.channel.username}</h1>
    </div>
  )
}
