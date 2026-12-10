
import React, { useState } from 'react'
import { Search, History, Trash2 } from 'lucide-react'
import { SideNav } from '../../componets/SideNavbar/SideNav'
import { WatchHistoryVideoCard } from './WatchHistoryVideoCard'

const dummyHistory = [
    {
        _id: "1",
        title: "React JS Complete Course for Beginners | in Hindi",
        thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600",
        username: "Code With Harry",
        avatar: "https://placehold.co/100x100?text=C",
        duration: "2:30:45",
        views: "2.3M views",
        watched: "Watched today"
    },
    {
        _id: "2",
        title: "JavaScript Complete Course in Hindi | From Basics to Advanced",
        thumbnail: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=600",
        username: "Apna College",
        avatar: "https://placehold.co/100x100?text=A",
        duration: "1:45:20",
        views: "4.1M views",
        watched: "Watched yesterday"
    },
    {
        _id: "3",
        title: "Data Structures and Algorithms Full Course",
        thumbnail: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600",
        username: "take U forward",
        avatar: "https://placehold.co/100x100?text=T",
        duration: "3:20:10",
        views: "6.7M views",
        watched: "Watched 2 days ago"
    },
    {
        _id: "4",
        title: "Complete C++ Programming Course",
        thumbnail: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=600",
        username: "CodeHelp",
        avatar: "https://placehold.co/100x100?text=C",
        duration: "2:18:36",
        views: "3.2M views",
        watched: "Watched 3 days ago"
    }
]

export const WatchHistory = ({ sideNavbar }) => {

    const [history, setHistory] = useState(dummyHistory)
    const [search, setSearch] = useState("")

    const filteredHistory = history.filter((video) =>
        video.title.toLowerCase().includes(search.toLowerCase()) ||
        video.username.toLowerCase().includes(search.toLowerCase())
    )

    const removeHistory = (id) => {
        setHistory(prev => prev.filter(video => video._id !== id))
    }

    const clearHistory = () => {
        setHistory([])
    }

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
                        onClick={clearHistory}
                        className="flex items-center gap-2 bg-[#272727] hover:bg-[#3f3f3f] px-5 py-3 rounded-full"
                    >
                        <Trash2 size={19} />
                        Clear all
                    </button>

                </div>


                {/* Video list */}

                <div className="flex flex-col">

                    {filteredHistory.length > 0 ? (

                        filteredHistory.map((video) => (

                            <WatchHistoryVideoCard
                                key={video._id}
                                video={video}
                                removeHistory={removeHistory}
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
