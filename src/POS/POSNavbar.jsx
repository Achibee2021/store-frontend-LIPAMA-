import { Link, useLocation } from "react-router-dom";
import { ChartBarIcon, Cog6ToothIcon, CubeIcon, HomeIcon, NoSymbolIcon, PrinterIcon, ShoppingCartIcon, UserCircleIcon } from "@heroicons/react/24/solid";
import { useAuth } from "../auth/AuthContext";
import { useState } from "react";
import SupervisorPinModal from "../Components/SupervisorPinModal"
import { reprintReceipt, voidSale } from "../api/salesApi";



const POSNavbar = ({lastReceipt, onReprint}) => {
    const location = useLocation();
    const {user, logout} = useAuth();
    const isSupervisor = ["ADMIN", "MANAGER"].includes(user?.role);
    const [showpinModal, setShowPinModal] = useState(false);
    const [pendingAction, setPendingAction] = useState(null);

    const isVoided = lastReceipt?.status === "voided"
    const hasReceipt = !!lastReceipt;
    


    const handleReprint = async (pin = null) => {
        try {
            const res = await reprintReceipt(lastReceipt.id, pin);
            onReprint(res.data);
            setShowPinModal(false);
            setPendingAction(null)
        } catch  {
            alert("Reprint failed")
        }
    };

    const handleVoid = async (pin = null) => {
        try {
            await voidSale(lastReceipt.id, pin);
            alert("Sale successfully voided");
            setShowPinModal(false)
            setPendingAction(null)
        } catch (error) {
            alert("Void failed")
        }
    }


    const navItems = [
        {path:'/pos', name:'Register', icon:HomeIcon, roles:["EMPLOYEE", "ADMIN"]},
        {path:'/products', name:'Inventory', icon:CubeIcon, roles:[ "ADMIN"]},
        {path:'/sales', name:'Analytics', icon:ChartBarIcon, roles:[ "ADMIN"]},
        {path:'/settings', name:'Settings', icon:Cog6ToothIcon, roles:[ "ADMIN"]}
    ];

    const allowedItems = navItems.filter(item => item.roles.includes(user?.role));
   
    return (
        <nav className="bg-white border-b px-6 h-16 
                flex items-center justify-between shadow-sm">
            {/**Left Side */}
            <div className="flex items-center gap-8">
                <div className="flex items-center gap-2 text-indigo-600 font-black text-xl">
                    <ShoppingCartIcon className="w-6 h-6" />
                    <span>STORE</span>
                </div>
                {/**Center  */}
                <div className="hidden md:flex items-center gap-1">
                    {allowedItems.map((item) => (
                        <Link key={item.path} to={item.path}
                            className={`flex items-center gap-2 px-4 py-2
                                rounded-xl text-sm font-bold transition-all
                                ${location.pathname === item.path
                                    ? 'bg-indigo-50 text-indigo-600'
                                    : 'text-gray-500 hover:bg-gray-50'
                                }`}
                        >
                            <item.icon className="w-4 h-4"/>
                            {item.name}
                        </Link>
                    ))}
                </div>
            </div>
            
            
            {/**Right side */}
            <div className="flex items-center gap-3">
                {/** Reprint button */}
                <button
                    disabled={!hasReceipt || isVoided}
                    onClick={() => {
                        if (isSupervisor) {
                            onReprint()
                        } else {
                            setShowPinModal(true)
                            setPendingAction("REPRINT")
                        }
                    }}
                    title={isVoided ? "Cannont reprint voided sale"
                            : "Reprint Receipt"
                    }
                    className={`p-2.5 rounded-xl transition-all ${
                        hasReceipt && !isVoided
                        ? 'bg-gray-100 text-gray-700 hover:bg-gray-200 active:scale-95'
                        : 'bg-gray-50 text-gray-300 cursor-not-allowed'
                    }`}
                >
                    <PrinterIcon className="w-5 h-5"/>
                </button>

                {/**Void button */}
                <button 
                    disabled={!hasReceipt || isVoided}
                    onClick={() => {
                        if (isSupervisor) {
                            handleVoid();
                        } else {
                            setShowPinModal(true)
                            setPendingAction("VOID");
                        }
                    }}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-sm transition-all ${
                        hasReceipt && !isVoided
                        ? 'bg-red-50 text-red-600 hover:bg-red-600 hover:text-white active:scale-95'
                        :'bg-gray-50 text-gray-300 cursor-not-allowed'
                    }`}>
                    {isVoided ? <NoSymbolIcon className="w-4 h-4"/> : null}
                    {isVoided ? "Voided" : "Void Sale"}
                </button>

                <div className="h-8 w-[1px] bg-gray-200 mx-2"></div>
                <div className="flex items-center gap-3 ml-2">
                    <div className="text-right hidden sm:block">
                        <p className="text-[10px] font-black text-indigo-500 uppercase tracking-widest">
                            {user?.role}
                        </p>
                        <p className="text-sm font-bold text-gray-800 leading-none">
                            {user?.username}
                        </p>
                    </div>
                    <button onClick={logout} className="p-2 bg-gray-100 rounded-full
                        text-gray-600 hover:bg-red-50 hover:text-red-600
                        transition-colors">
                        <UserCircleIcon className="w-6 h-6"/>
                    </button>
                </div>   
            </div>
            {SupervisorPinModal && (
                <SupervisorPinModal open={showpinModal}
                    onClose={() => {
                        setShowPinModal(false)
                        setPendingAction(null)    
                    }}
                    onConfirm={(pin) => {
                        if (pendingAction === "REPRINT"){
                            handleReprint(pin);
                        }
                        if (pendingAction === "VOID"){
                            handleVoid(pin)
                        }
                    }}
                />
            )}
        </nav>
    );

};

export default POSNavbar;