import SideBar from "../components/SideBar";
import Header from "../components/Header";
import MainContent from "../components/MainContent";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
function DashBoredLayouts(){
    const [showSideBar ,setShowSideBar] = useState (true)
    const [activePage ,setAvtivePage] = useState("Home")
    const navgiate =useNavigate();
    const toggleSideBar= () =>{
        setShowSideBar (!showSideBar)
    }
    const handleLogout =() =>{
     navgiate("/Login");    
    }
    return (
        <div className="layout">
            {showSideBar && (
<SideBar activePage={activePage} onPageChange={setAvtivePage} onLogout={handleLogout}/>
            )}
<div> 
<Header onToggleSideBar ={toggleSideBar} />
 <MainContent activePage={activePage} />
 </div>
        </div>
    )}

export default DashBoredLayouts;