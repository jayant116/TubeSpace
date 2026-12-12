
import React, { useState,useEffect } from 'react'
import { Search, History, Trash2 } from 'lucide-react'
import { SideNav } from '../../componets/SideNavbar/SideNav'
import { WatchHistoryVideoCard } from './WatchHistoryVideoCard'
import axios from 'axios'



export const WatchHistory = ({ sideNavbar }) => {

    const [history, setHistory] = useState([])
    const [refresh, setRefresh] = useState(false)

    useEffect(()=>{
    
              const getWatchHistoryHandler=async()=>{
    
                try {
     
                  const response=await axios.get(`/api/v1/Watchhistory/`);
    
                 setHistory(response.data.data);
                  
                } catch (error) {
    
                  console.log("error in getting WatchHistory",error);
                  
                }
    
              }
    
              getWatchHistoryHandler();
    
        },[refresh])
    
    

   
    return (

        <div className="flex h-full w-full bg-[#181818] text-white overflow-hidden">

            <SideNav sideNavbar={sideNavbar} />

            <div className="flex-1 h-full overflow-y-auto hide-scrollbar px-6">


                {/* Heading */}

                <div className="flex items-center justify-between mt-8 mb-8">

                    <div className="flex items-center gap-4">

                        <History size={38} />

                        <div>
                            <h1 className="text-3xl font-bold">
                                Watch History
                            </h1>

                            <p className="text-gray-400 text-sm mt-1">
                                Videos you've watched
                            </p>
                        </div>

                    </div>

                    <button
                        
                        className="flex items-center gap-2 bg-[#272727] hover:bg-[#3f3f3f] px-5 py-3 rounded-full"
                    >
                        <Trash2 size={19} />
                        Clear all
                    </button>

                </div>


                {/* Video list */}

                <div className="flex flex-col">

                    {history.length > 0 ? (

                        history.map((video) => (

                            <WatchHistoryVideoCard
                                key={video._id}
                                video={video}
                                setRefresh={setRefresh}
                            />

                        ))

                    ) : (

                        <div className="flex flex-col items-center justify-center mt-24 text-gray-400">

                            <History size={55} />

                            <h2 className="text-xl font-semibold mt-4">
                                No watch history found
                            </h2>

                            <p className="text-sm mt-2">
                                Your watched videos will appear here.
                            </p>

                        </div>

                    )}

                </div>

            </div>

        </div>
    )
}
