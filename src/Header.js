import React, { useState } from "react";
import Sidebar from "./Sidebar";

function Header(){
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className='header-container'>
            <button className="header-toggle" aria-label="menu" onClick={() => setSidebarOpen(true)}>☰</button>
            <img src='/assets/logo2.png' alt='The Hot Mess Express' />
            <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        </div>
    )
}

export default Header;