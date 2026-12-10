import React from 'react'
import { SideNav } from "../SideNavbar/SideNav";
import HomePage from './HomePage'
export const Home = ({sideNavbar}) => {
  
  return (
    <div className="flex w-full h-full min-w-0 overflow-hidden  bg-[#181818] ">
      <SideNav sideNavbar={sideNavbar} />

      <div className="flex-1 min-w-0 overflow-x-hidden hide-scrollbar ">
        <HomePage sideNavbar={sideNavbar} />
      </div>
    </div>
  )
}
