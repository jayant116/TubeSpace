
import React from 'react'
import { MoreVertical, Trash2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

export const WatchHistoryVideoCard = ({ video,setRefresh }) => {

    const navigate = useNavigate()
      
   const removeHistory=async()=>{

    try {
        const response =await axios.delete(`/api/v1/Watchhistory/removeVideoFromWatchHistory/${video.video._id}`)
        setRefresh(prev=>!prev)
    } catch (error) {
        console.log(error);
    }

   }

    return (

        <div className="flex gap-5 py-3 border-b border-[#303030] group">

            {/* Thumbnail */}

            <div
                className="relative shrink-0 cursor-pointer"
                onClick={() => navigate(`/video/${video.video._id}`)}
            >

                <img
                    src={video.video?.thumbnail}
                    alt={video?.video?.title}
                    className="w-64 h-36 object-cover rounded-xl"
                />

                <span className="absolute bottom-2 right-2 bg-black text-white text-xs px-2 py-1 rounded">
                    {400}
                </span>

            </div>


            {/* Video Details */}

            <div className="flex flex-1 justify-between min-w-0">

                <div
                    className="flex flex-col gap-2 cursor-pointer"
                    onClick={() => navigate(`/video/${video.video._id}`)}
                >

                    <h2 className="text-lg font-semibold line-clamp-2 hover:text-gray-300">
                        {video.video?.title}
                    </h2>

                    <div className="flex items-center gap-2 mt-1">

                        <img
                            src={video.video?.owner?.avatar}
                            alt=""
                            className="h-7 w-7 rounded-full object-cover"
                        />

                        <span className="text-gray-400 text-sm">
                            {video.video?.owner?.username}
                        </span>

                    </div>

                   <p className="text-gray-400 text-sm">
                      {video.video?.views?.toLocaleString("en-IN")} views
                   </p>

                </div>

                {/* Remove button */}

                <button
                    onClick={() =>removeHistory()}
                    className="h-fit p-2 rounded-full hover:bg-[#303030] opacity-0 group-hover:opacity-100 transition"
                    title="Remove from watch history"
                >
                    <Trash2 size={19} />
                </button>

            </div>

        </div>
    )
}
