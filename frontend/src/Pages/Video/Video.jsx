import React, { useState } from 'react'
import { ThumbsUp, ThumbsDown } from 'lucide-react'
import { Comment } from '../../componets/comment/Comment'
import { RightVideoCard } from '../../componets/RightVideoCard/RightVideoCard'
import { SideNav } from '../../componets/SideNavbar/SideNav'

import { useParams } from "react-router-dom";
import { useEffect } from 'react';
import axios from 'axios';



export const Video = ({sideNavbar}) => {

 

    const {videoId}  =useParams()
    const [videodetail,setVideo]=useState({})
    const [ownerdetails,setOwnerdatils]=useState({})
    const [subscribestate,setSubscribestate] = useState(false)
    const [toggle,setToggle] = useState(false)
    const [currentuser,setCurrentuser]= useState({})
 
    const [commentcontent,setCommentcontent] =useState("")
    const [refreshComments, setRefreshComments] = useState(false);
    const [getcomment,setGetcomment]=useState([])
    const [likedcount,setLikedcount]=useState(0);
    const [togglelike,setTogglelike]=useState(false)
    const [likestate,setLikestate]=useState(false) 
    // get video 
  useEffect(()=>{
  
    const handleVideoReq= async()=>{
         try{

    const response= await axios.get(`/api/v1/videos/getvideo/${videoId}`)

     setVideo(response.data.data)

   }catch(error){
    console.log(error)
     alert('video has some error while loading');
   }
    }

   handleVideoReq()
    
  },[videoId])
   
  // get owner

  useEffect(()=>{
   if (!videodetail.owner) return;
    const handleOwnerReq= async()=>{
         try{

    const response= await axios.get(`/api/v1/users/getUser/${videodetail.owner}`)

     setOwnerdatils(response.data.data)
   
     

   }catch(error){
    console.log(error)
     alert('error while fetching owner deatils');
   }
    }

   handleOwnerReq()
    
  },[videodetail.owner])

    // get current user
   
  useEffect(()=>{

   const getcurrentUser=async()=>{
    
      try{
      const response =await axios.get('/api/v1/users/getCurrentUser') 
      setCurrentuser(response.data.data)
      
      }catch(error){
         console.log('error while getting current user in videoplay',error)
      }

   }

    getcurrentUser()

  },[])


  // handle subscribe toggle

  const HandlerSubscribe =async ()=>{
     
    try{
          const response =await axios.post(`/api/v1/subscription/toggleSubscription/${videodetail.owner}`)
         setToggle((prev)=>!prev)
         

    }catch(error){
       alert('error')
    }
  

  }

   //current subscribeStatus 

    
   useEffect(()=>{
    
        if (!videodetail.owner) return;
      
  const subscribeStatus= async()=>{
      try{
      const response =await axios.get(`/api/v1/subscription/SubscribedStatus/${videodetail.owner}`)
       
      setSubscribestate(response.data.message)
      }catch(error){
            console.log("Subscription error:", error)
  }
  }
  

  subscribeStatus()

   },[videodetail.owner,toggle]) 

  //get comment

  useEffect(()=>{

   const Getcomment=async()=>{

     try{

      const response =await axios.get(`/api/v1/comment/c/${videoId}`)
      setGetcomment(response.data.data)
     }catch(error){
        console.log(error)
     }


    }

    Getcomment()


  },[refreshComments])

  //add comment
   const CommentHandler =async()=>{
     
    try{

      if(commentcontent=="")
      {
        return;
      }
      
      const response = await axios.post(`/api/v1/comment/${videoId}`,{
                content: commentcontent
            },
            {
                withCredentials: true
            })

      setRefreshComments(prev=>!prev)
      setCommentcontent("")

    }catch(error){
        console.log(error)
    }
    


   }

   //getVideoLikeCount

   useEffect(()=>{

    const LikeCountHandler=async()=>{

          try {
            const response = await axios.get(`/api/v1/videos/getlikedcount/${videoId}`);

            setLikedcount(response.data.data)
          } catch (error) {
            console.log(error)
          }

    }

    LikeCountHandler();


   },[togglelike,videoId])

   //togglelike
 
    
    const togglelikeHandler=async()=>{

          try {
            const response = await axios.post(`/api/v1/like/videos/${videoId}`);
              setTogglelike(prev=>!prev)
          } catch (error) {
            console.log(error)
          }

    }

   // checkLike status

    useEffect(()=>{

    const LikeStatusHandler=async()=>{

          try {
            const response = await axios.get(`/api/v1/videos/getlikedstatus/${videoId}`);

             setLikestate(response.data.data)
          } catch (error) {
            console.log(error)
          }

    }

    LikeStatusHandler();


   },[togglelike,videoId])
   

   // inc view

   useEffect(()=>{

    const ViewIncrementHandler=async()=>{

          try {
            const response = await axios.post(`/api/v1/videos/${videoId}/views`);
                 
                 console.log(response)

             setLikestate(response.data.data)
          } catch (error) {
            console.log(error)
          }

    }

    ViewIncrementHandler();


   },[videoId])
   
   // add video to watchlist
   
    useEffect(()=>{

          const addToWatchHistoryHandler=async()=>{

            try {
 
              const response=await axios.post(`/api/v1/Watchhistory/addVideoToWatchHistory/${videoId}`);

             
              
            } catch (error) {

              console.log("error in addToWatch",error);
              
            }

          }

          addToWatchHistoryHandler();

    },[videoId])



  return (
    <div className='flex flex-row h-full w-full overflow-hidden bg-[#181818] '>
      <SideNav className='h-full w-30' sideNavbar={sideNavbar}  toggle={toggle} />
    <div
  className={`h-full shrink-0 hide-scrollbar overflow-y-auto m-2 ${
    sideNavbar ? "w-3xl" : "w-5xl"
  }`}
>
     <div className=' h-120 w-full '>
       <video src={videodetail.videoFile} className='w-full h-full object-cover rounded-2xl' autoPlay loop  playsInline controls></video>
     </div>
     <div className='bg-[#181818] min-h-100 w-full'>
      <div className='h-20 w-full '>
        <div className='flex flex-col gap-3'>
         <div className='text-white'>
           <h1>{videodetail.title}</h1>
         </div>
         <div className='flex flex-row gap-3 text-white'>
            <div><img src={ownerdetails.avatar} alt="" className='h-10 w-10 rounded-4xl'/></div>
            <div>
                <div>
                   Demo
                </div>
                <div>
                   5.5k subscriber
                </div>
            </div>
           { currentuser?._id !== videodetail.owner &&( <div className={`h-10 w-24 rounded-3xl  text-center justify-center pt-2  ${subscribestate?'bg-[#272727] text-white':'bg-white text-black'}`}>
              <button onClick={HandlerSubscribe} > {subscribestate ? "Subscribed" : "Subscribe"} </button>
            </div>)}
            <div className='text-white ml-auto mr-7 mb-2'>
                            
                <div className="flex items-center bg-[#272727] rounded-full h-12 w-fit px-5 gap-5 text-white">

                <div className="flex items-center gap-2 cursor-pointer" onClick={()=>togglelikeHandler()}>
                    <ThumbsUp size={25} strokeWidth={2} className={`${likestate?'text-blue-800':'text-white'}`} />
                    <span className="text-sm font-medium" >{likedcount}</span>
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
        <h2>{videodetail.description}</h2>
      </div>
      </div>
      <div className='flex flex-col gap-2'>
      <div className='flex flex-row gap-2 text-white'>
        <h1>1</h1>
        <h1>Comments</h1>
      </div>
      <div className='flex flex-row gap-2 text-white '>
        <div className='object-cover '>
         <img src={currentuser.avatar} alt="" className='h-10 w-10  rounded-4xl' />
         </div>
         <div className='flex flex-col gap-2'>
         <textarea type="text" placeholder='Add a Comment...' className='h-7 w-full border-none outline-none  focus:outline-none focus:ring-0' value={commentcontent ?? ""} onChange={(e)=>setCommentcontent(e.target.value)}/>
         <div className='border w-120 h-0 border-[#3F3F3F]'></div>  
         </div>
      </div>
      </div>
      <div className='flex flex-row w-full'>
      <div className='flex flex-row gap-3 ml-auto mr-15'>
        <div  className='h-10 w-24 rounded-3xl bg-white text-center justify-center pt-2 text-black'  onClick={()=>setCommentcontent(null)}><button>Cancel</button></div>
       { commentcontent !== "" && (<div  className='h-10 w-24 rounded-3xl bg-white text-center justify-center pt-2 text-black  cursor-pointer ' onClick={CommentHandler} ><button>Comment</button></div>)}
      </div>
    </div>
    <div className='w-full  min-h-100  flex flex-col gap-4 mt-3'>

         { getcomment.map((comment)=>(
    
          <Comment key={comment._id} comment={comment} />
           ))
            }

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
