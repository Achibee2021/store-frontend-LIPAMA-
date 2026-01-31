import React, { useState } from "react";
import Sidebar from "./Sidebar";
import { HomeIcon, ShoppingCartIcon } from "@heroicons/react/24/solid";
import { Link } from "react-router-dom";

const Layout = ({children}) => {
    const [sidebarOpen, setSidebarOpen] = useState(true);

    return (
        <div className="flex min-h-screen bg-gray-100">

            <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen}/>

            <div className="flex-1 flex flex-col">
                <header className="h-16 bg-white border-b flex items-center px-8 justify-between">
                    <div className="flex items-center gap-2 text-indigo-600 font-black">
                        <ShoppingCartIcon className="w-6 h-6"/>
                        <span>STORE MANAGMENT</span>
                    </div>
                    <Link to="/pos" className="text-sm font-bold text-gray-500 hover:text-indigo-600 flex items-center gap-2">
                        <HomeIcon className="w-4 h-4"/>Back to POS
                    </Link>
                </header>

                <main className="p-8 overflow-y-auto">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default Layout;

            