import React, { useState } from "react";
import { Menu } from "lucide-react";
import { useNavigate } from 'react-router-dom'
import { Login } from "../Login/Login";

function Header({setSideNavbar,sideNavbar}) {
  const [user,setUser]=useState("https://ui-avatars.com/api/?name=User&background=555&color=fff")
  const [userProfile,setUserProfile] =useState(false)
  const [login,setLogin]=useState(false)

     const handelEvent=()=>{
      setUserProfile(prev=>!prev)
     }

     const setSideNavbarFuntion=()=>
     { 
      setSideNavbar(prev => !prev)
          
     }
     const navigate = useNavigate();
     
     function onClickOnPopUpOption(btn)
     {
     handelEvent();
      if(btn=='login')
      {
         setLogin(true)
      }
      else{

      }
     }

  return (
    <header className="flex shrink-0 z-50 items-center justify-between bg-[#181818] text-white px-8 py-4">

      {/* Logo & */ }
      <div className="flex gap-3">
        <div className="pt-1 cursor-pointer" onClick={setSideNavbarFuntion}>
         <Menu/>
        </div>
      <h1 className="text-2xl font-bold text-pink-600">
        TubeSpace
      </h1>
      </div>
      {/* Search */}
      <div className="flex w-[40%]">
        <input
          type="text"
          placeholder="Search videos..."
          className="w-full bg-[#252525] border border-gray-700 px-4 py-2 rounded-l-full outline-none"
        />

        <button className="bg-[#333333] px-6 rounded-r-full hover:bg-gray-600 cursor-pointer">
          Search
        </button>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-4 ">
        <button className="bg-[#181818] px-4 py-2 rounded-full border-2 border-[#181818]  hover:border-pink-600 cursor-pointer" onClick={()=> navigate('/upload')}>
          + Create
        </button>

        <div >
          <img src={user} alt="" className=" rounded-full object-cover h-10 w-10 cursor-pointer" onClick={handelEvent} />
           
         
        { userProfile &&(
          <div className="absolute z-20 flex-col bg-indigo-950 h-30 w-22 top-17 left-340 flex justify-center pl-3 cursor-pointer">
          
            <div onClick={() => onClickOnPopUpOption('login')}>Login</div>
               <div>.................</div>
              <div onClick={() => {navigate("/profile") ,handelEvent()}} className='cursor-pointer'>profile</div>
              <div>.................</div>
              <div onClick={() => onClickOnPopUpOption('login')}>Logout</div>

          </div>)
          }
         
        </div>
      </div>

      {
          login && <div className="z-10 absolute top-50 left-150">
            <Login setLogin={setLogin} />
          </div>
      }

    </header>
  )
}

export default Header
