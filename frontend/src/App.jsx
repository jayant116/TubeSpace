import { useEffect, useState } from 'react'
import Header from './componets/Header/Header'

import {Route,Routes} from 'react-router-dom'
import { Home } from './componets/Home/Home'
import { Video } from './Pages/Video/Video.jsx'
import { Profile } from './Pages/Profile/Profile'
import { VideoUpload } from './Pages/VideoUpload/VideoUpload'
import { SignUp } from './Pages/SignUp/SignUp.jsx'
import { UserLiked } from './Pages/UserLiked/UserLiked.jsx'
import { WatchHistory } from './Pages/WatchHistory/WatchHistory.jsx'

function App() {

 const [sideNavbar,setSideNavbar]=useState(true);



  return (
    <>
    <div className="h-screen flex flex-col ">
    <Header setSideNavbar={setSideNavbar} sideNavbar={sideNavbar} />
    <div className="flex flex-1 min-h-0 overflow-hidden">
     {/* Routing */}
        
    <Routes>
      <Route path='/' element={<Home  sideNavbar={sideNavbar} />}/>
      <Route path='/video/:videoId' element={<Video  sideNavbar={sideNavbar}/>}/>
      <Route path='/profile' element={<Profile sideNavbar={sideNavbar}/>}/>
       <Route path='/upload' element={<VideoUpload sideNavbar={sideNavbar}/>}/>
       <Route path='/signup' element={<SignUp sideNavbar={sideNavbar}/>}/>
       <Route path='/liked' element={<UserLiked sideNavbar={sideNavbar}/>}/>
       <Route path='/watchhistory' element={<WatchHistory sideNavbar={sideNavbar}/>}/>
    </Routes>
    

    </div>
    </div>
    </>
  )
}

export default App
