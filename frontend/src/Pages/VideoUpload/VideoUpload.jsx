import React, { useState } from 'react'
import { SideNav } from '../../componets/SideNavbar/SideNav'
import { useNavigate } from 'react-router-dom'
import axios from "axios";
export const VideoUpload = ({sideNavbar}) => {
    
  const navigate = useNavigate();

  

  const [title,setTitle]=useState("")
  const [description,setDescription]=useState("")
  const [thumbnail,setThumbnail]=useState(null)
  const [newvideo,setVideo]=useState(null)
 

  const [loading,setLoading] =useState(false)

const handleUpload = async () => {
  if (!title || !description || !thumbnail || !newvideo) {
    alert("Please fill all fields and select both files");
    return;
  }

  try {
    setLoading(true);

    const formData = new FormData();

    formData.append("title", title);
    formData.append("description", description);
    formData.append("newvideo", newvideo);
    formData.append("thumbnail", thumbnail);

    const response = await axios.post(
      "/api/v1/videos/publish",
      formData,
      {
        withCredentials: true,
      }
    );

    console.log("Upload successful:", response.data);

    alert("Video uploaded successfully!");

    navigate("/");
  } catch (error) {
    console.error("Upload failed:", error.response?.data || error.message);

    alert(
      error.response?.data?.message || "Video upload failed"
    );
  } finally {
    setLoading(false);
  }
};

console.log(sideNavbar)

  return (
    <div className='flex flex-row h-full w-full bg-[#181818]'>
      
        <SideNav sideNavbar={sideNavbar}/>
        
        <div className='flex h-full w-full items-center justify-center '>
          <div className='h-130 w-160 bg-slate-700 border-2 border-stone-400 text-white'>
            <div className='w-full h-min-0 flex flex-row gap-2 justify-center mt-7'>
              
              <div className='object-cover h-10 w-10'>
              <img src="/youtube-logo.png" alt="" className='h-full w-full object-contain' />
              </div>
              <div className='mt-2'>Upload Video</div>
              
            </div>
            <div className='w-full h-min-0 flex flex-col gap-5 items-center mt-10'>
            <input type="text" placeholder='Title of Video' 
                 value={title}
                 onChange={(e)=>setTitle(e.target.value)}
                 className='w-70 bg-transparent border border-gray-500 
                  rounded-lg p-2 text-white outline-none resize-none
                  focus:border-blue-500' />
              <textarea
                  placeholder="Description..."
                  value={description}
                  onChange={(e)=>setDescription(e.target.value)}
                  className="w-70  bg-transparent border border-gray-500 
                  rounded-lg p-3 text-white outline-none resize-none
                  focus:border-blue-500 overflow-hidden overflow-y-auto [&::-webkit-scrollbar]:hidden"
                />
            
            </div>

          <div className='flex flex-col gap-5 p-5 items-center'>

            {/* Thumbnail */}
            <div className='flex flex-row gap-2'>
              <h1 className='text-white text-lg font-semibold mt-1'>Thumbnail</h1>

              <input
                type="file"
                accept="image/*"
                onChange={(e)=>setThumbnail(e.target.files[0])}
                className='w-full text-sm text-gray-400
                file:mr-4 file:py-2 file:px-4
                file:rounded-lg file:border-0
                file:bg-[#303030] file:text-white
                hover:file:bg-[#404040] cursor-pointer'
              />
            </div>

            {/* Video */}
            <div className='flex flex-row gap-2'>
              <h1 className='text-white text-lg font-semibold mt-1'>Video</h1>

              <input
                type="file"
                accept="video/*"
                onChange={(e)=>setVideo(e.target.files[0])}
                className='w-full text-sm text-gray-400
                file:mr-4 file:py-2 file:px-4
                file:rounded-lg file:border-0
                file:bg-[#303030] file:text-white
                hover:file:bg-[#404040] cursor-pointer'
              />
            </div>

          </div>
           
           {
            loading && 
            <div className="text-pink-500 text-sm text-center mt-4">
            Uploading your video... Please wait.
          </div>
           }

          <div className='flex justify-center gap-3 mt-6'>

            <button onClick={handleUpload} className='bg-[#303030] text-white font-semibold px-6 py-2 rounded-full hover:bg-white hover:text-black transition cursor-pointer'>
              Upload
            </button>

            <button
              onClick={() => navigate('/')}
              className='bg-[#303030] text-white font-semibold px-6 py-2 rounded-full  hover:bg-white hover:text-black transition cursor-pointer'
            >
              Home
            </button>

          </div>

          </div>
        </div>

    </div>
  )
}
