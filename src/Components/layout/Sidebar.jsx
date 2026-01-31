import React, { useState } from "react";
import {HomeIcon,Bars3Icon,XMarkIcon,
    CubeIcon,ShoppingBagIcon,UserCircleIcon,
    CurrencyDollarIcon,DocumentTextIcon,TruckIcon,
UserIcon,ArrowPathIcon} from '@heroicons/react/24/solid';
import { Link } from "react-router-dom";

const menuItems = [
    {name:"Dashboard/Home", icon:HomeIcon, path:"/settings"},
    {name:"Categories", icon:CubeIcon, path:"/categories"},
    {name:"Customers", icon:UserIcon, path:"/customers"},
    {name:"Suppliers", icon:TruckIcon, path:"/suppliers"},
    {name:"Products", icon:ShoppingBagIcon, path:"/products"},
    {name:"Users", icon:UserCircleIcon, path:"/users"},
    {name:"Sales", icon:CurrencyDollarIcon, path:"/sales"},
    {name:"Sales Items", icon:DocumentTextIcon, path:"/sales-items"},
    {name:"Stock Movement", icon:ArrowPathIcon, path:"/stock-movement"}
]
const Sidebar= ({isOpen, setIsOpen}) => {
    const widtClass = isOpen ? "w-64" : "w-20";

    return (
        /*<div className="flex">*/
            <div className={`bg-gray-800 transition-all duration-300 text-white min-h-screen flex-shrink-0
                ${widtClass}`}>
                <div className={`flex items-center p-4 border-b border-gray-700 h-16 ${isOpen ? "justify-between" : "justify-center"}`}>
                    {isOpen && <h2  className="text-xl font-bold text-indigo-300"> ADMIN</h2>}
                    <button className="p-2 text-white hover:bg-gray-700 rounded-lg" onClick={() => setIsOpen(!isOpen)}>
                        {isOpen ? (<XMarkIcon className="w-6" /> ):( <Bars3Icon className="w-6 " />)}
                    </button>
                </div>
                <nav className="mt-4">
                    {menuItems.map((item) => (
                        <Link 
                            key={item.path}
                            to={item.path}
                            className="flex items-center p-4 hover:bg-gray-700 transition-colors group">
                                <item.icon className="w-6 h-6 text-gray-300 group-hover:text-indigo-400"/>
                                {isOpen && <span className="ml-4 whitespace-nowrap">
                                    {item.name}
                                </span>}
                        </Link>
                    ))}
                </nav>
            </div>
        /*</div>*/
    );
};

export default Sidebar;