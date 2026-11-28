import { useEffect, useState } from 'react'
import Header from './componets/Header/Header'
import { SideNav } from './SideNavbar/SideNav'



function App() {

 const [sideNavbar,setSideNavbar]=useState(true);



  return (
    <>
    <div className="h-screen overflow-hidden">
    <Header setSideNavbar={setSideNavbar} sideNavbar={sideNavbar} />
    <SideNav sideNavbar={sideNavbar} />
    </div>
    </>
  )
}

export default App
