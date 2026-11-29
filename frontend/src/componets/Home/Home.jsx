import React from 'react'
import { SideNav } from "../SideNavbar/SideNav";
import HomePage from './HomePage'
export const Home = ({sideNavbar}) => {
  return (
    <div className="flex w-full h-full min-w-0 overflow-hidden">
      <SideNav sideNavbar={sideNavbar} />

      <div className="flex-1 min-w-0 overflow-y-auto">
        <HomePage sideNavbar={sideNavbar} />
      </div>
    </div>
  )
}
