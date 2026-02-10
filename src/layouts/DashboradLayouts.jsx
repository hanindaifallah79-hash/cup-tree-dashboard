import SideBar from "../components/SideBar";
import Header from "../components/Header";
import MainContent from "../components/MainContent";
import { useState } from "react";
function DashBoredLayouts({ setIsLoggedIn }) {
    const [showSideBar, setShowSideBar] = useState(true);
    const [activePage, setAvtivePage] = useState("Home");
    
    const toggleSideBar = () => {
        setShowSideBar(!showSideBar);
    };
    
    const handleLogout = () => {
        setIsLoggedIn(false);
    };
    
    return (
        <div className="layout">
            {showSideBar && (
                <SideBar activePage={activePage} onPageChange={setAvtivePage} onLogout={handleLogout} />
            )}
            <div>
                <Header onToggleSideBar={toggleSideBar} />
                <MainContent activePage={activePage} />
            </div>
        </div>
    );
}

export default DashBoredLayouts;