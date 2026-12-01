import React from 'react'
import { HomeDown } from './HomeDown'
 const HomePage = ({sideNavbar}) => {
  return (
<div className={`grid gap-x-2 bg-[#181818] pr-5 gap-y-4 ${sideNavbar ? 'grid-cols-3' : 'grid-cols-4'}`}>
  <HomeDown sideNavbar={sideNavbar} />
  <HomeDown sideNavbar={sideNavbar}/>
  <HomeDown sideNavbar={sideNavbar}/>
  <HomeDown sideNavbar={sideNavbar}/>
  <HomeDown sideNavbar={sideNavbar}/>
  <HomeDown sideNavbar={sideNavbar}/>
  <HomeDown sideNavbar={sideNavbar}/>
  <HomeDown sideNavbar={sideNavbar}/>
  <HomeDown sideNavbar={sideNavbar}/>
  <HomeDown sideNavbar={sideNavbar}/>
  <HomeDown sideNavbar={sideNavbar}/>
</div>
  )
}
export default HomePage
