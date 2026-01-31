import { useEffect, useState } from "react";
import { getCategories } from "../api/productsApi";
import { useAuth } from "../auth/AuthContext";

const POSSidebar= (
    {onSelectedCategory}
) => {

    const {logout} = useAuth();
    const [categories, setCategories] = useState([])

    useEffect(() => {
        getCategories()
        .then(res => setCategories([{id:null, name:'All Categories'}, ...res.data]))
        .catch(err => console.log(err))
    }, []);
    

    return (
        <aside className="w-64 bg-white border-r border-gray-100 flex
         flex-col shrink-0 h-full overflow-hidden">
            <div className="p-6 border-b border-gray-50">
                <h2 className="text-xs font-black text-gray-400 uppercase tracking-widest">
                    Categories
                </h2>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-2 custom-scrollbar">
                {categories.map((cat) => {
                    const isActive = onSelectedCategory === cat.id;
                    return (
                            <button key={cat.id || 'all'}
                                onClick={() => onSelectedCategory(cat.id)}
                                className={`w-full text-left px-4 py-3
                                    rounded-xl font-bold text-sm 
                                    transition-all duration-200 ${
                                        isActive
                                        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100 translate-x-1'
                                        : 'bg-transparent text-gray-500 hover:bg-indigo-50 hover:text-indigo-600'
                                    }`}
                            >
                                {cat.name}
                            </button>
                    )
                })}
            </div>

            <div className="p-4 border-t border-gray-50">
                <button className="w-full p-3 bg-red-50 text-red-600
                    rounded-xl font-bold text-sm hover:bg-red-100
                    transition-colors flex items-center justify-center gap-2"
                    onClick={logout}>
                    
                    LogOut
                </button>
            </div>
        </aside>
    );
};

export default POSSidebar;