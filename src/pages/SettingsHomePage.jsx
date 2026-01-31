import { ArrowRightCircleIcon, ChartBarIcon, CubeIcon, ShoppingCartIcon, Squares2X2Icon, TruckIcon, UserCircleIcon } from "@heroicons/react/24/solid"
import { useAuth } from "../auth/AuthContext";
import { Link } from "react-router-dom";

const SettingsHome = () => {
    const dashboardCards = [
        {name: "Inventory", desc: "Manage Stock", path: "/products", icon: CubeIcon, color: "text-purple-500", bg: "bg-purple-50"},
        {name: "Analytics", desc: "Sales Data", path: "/sales", icon: ChartBarIcon, color: "text-blue-500", bg: "bg-blue-50"},
        {name: "Staff", desc: "User Roles", path: "/users", icon: UserCircleIcon, color: "text-orange-500", bg: "bg-orange-50"},
        {name: "Suppliers", desc: "Vendor List", path: "/suppliers", icon: TruckIcon, color: "text-emerald-500", bg: "bg-emerald-50"}
    ];

    return (
        <div className="flex flex-col items-center py-10">
            <div className="bg-indigo-100 rounded-3xl mb-6">
                <Squares2X2Icon className="w-12 h-12 text-indigo-600"/>
            </div>
            <h1 className="text-3xl font-black text-gray-800 mb-2">Managment Center</h1>
            <p className="text-gray-500 mb-10">Select a module to manage your store data.</p>

            <Link
                to="/pos"
                className="mb-12 flex items-center gap-4 bg-gray-900 hover:bg-indigo-700
                    text-white px-8 py-4 rounded-2xl font-bold transition-all transform hover:-translate-y-1"
            >
                <ShoppingCartIcon className="w-6 h-6 text-indigo-400"/>
                <span>Return to Register</span>
                <ArrowRightCircleIcon className="w-5 h-5 opacity-50"/>
            </Link>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-5xl">
                {dashboardCards.map((card) => (
                    <Link key={card.path} to={card.path} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all group">
                        <div className={`${card.bg} p-4 rounded-2xl w-fit mb-4`}>
                            <card.icon className={`w-8 h-8 ${card.color}`}/>
                        </div>
                        <h4 className="font-bold text-gray-800">{card.name}</h4>
                        <p className="text-xs text-gray-400">{card.desc}</p>
                    </Link>
                ))}
            </div>
        </div>
    );

    
};

export default SettingsHome;