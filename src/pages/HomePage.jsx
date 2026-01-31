import { ChartBarIcon, CubeIcon, Squares2X2Icon } from "@heroicons/react/24/solid"

const HomePage = () => {

     return (
         <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
             <div className="bg-indigo-100 p-6 rounded-full mb-6">
                 <Squares2X2Icon className="w-16 h-16 text-indigo-600"/>
             </div>
             <h1 className="text-4xl font-black text-gray-800 mb-2">
                 System <span className="text-indigo-600 underline decoration-wavy decoration-indigo-200">Managment</span>
             </h1>
             <p className="text-gray-500 max-w-md font-medium text-lg leading-relaxed">
                 welcome to the adminitration panel. Use the Sidebar on the left to manage
             </p>
 
             <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">
                 <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
                     <ChartBarIcon className="w-10 h-10 text-blue-500"/>
                     <div className="text-left">
                         <h4 className="font-bold text-gray-700">Analytics</h4>
                         <p className="text-xs text-gray-400">View performance</p>
                     </div>
                 </div>
                 <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
                     <CubeIcon className="w-10 h-10 text-purple-500"/>
                     <div className="text-left">
                         <h4 className="font-bold text-gray-700">Inventory</h4>
                         <p className="text-xs text-gray-400">Stocks levels</p>
                     </div>
                 </div>
                 <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
                     <Squares2X2Icon className="w-10 h-10 text-emerald-500"/>
                     <div className="text-left">
                         <h4 className="font-bold text-gray-700">Modules</h4>
                         <p className="text-xs text-gray-400">System settings</p>
                     </div>
                 </div>
             </div>
         </div>
     );
 };
 

export default HomePage;