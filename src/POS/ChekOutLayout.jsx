import { ArrowDownLeftIcon, BanknotesIcon, CheckCircleIcon, CreditCardIcon, DevicePhoneMobileIcon } from "@heroicons/react/24/solid";
import { useState } from "react";

const CheckOutLayout = (
    {cart, total, onBack, onConfirm}
) => {
    const paymentMethods = [
        {id:'card', name:"Credit Card", icon:CreditCardIcon},
        {id:'cash', name:"Cash", icon:BanknotesIcon},
        {id:'momo', name:"MoMo", icon:DevicePhoneMobileIcon},
        {id:'om', name:"OM", icon:DevicePhoneMobileIcon},
    
    ]
    const [paymentMethod, setPaymentMethod] = useState('card');
    const items = Object.values(cart);
    const [valueRecieved, setValueRecieved] = useState('')
    const amountRecieved = Number(valueRecieved)
    const [isValidating, setIsValidating] = useState(false)
    

    return (
        <div className="h-full flex-col bg-[#F8F9FD] overflow-hidden">
            <div className="px-10 py-10 shrink-0 flex items-center gap-6">
                
                <button
                    onClick={onBack}
                    className="bg-white p-4 rounded-3xl shadow-sm border
                        border-gray-100 hover:bg-gray-50 transition-all group"
                >
                    <ArrowDownLeftIcon className="w-6 h-6 text-gray-800 group-hover:-translate-x-1 transition-transform"/>
                </button>
                <h2 className="text-4xl font-black text-gray-800 tracking-tight">Finalise Payment</h2>
            </div>
            <div className="flex-1 overflow-y-auto px-10 pb-10">
                <div className="max-w-6xl mx-auto grid grid-cols-1
                    lg:grid-cols-12 gap-10">
                    <div className="lg:col-span-7 space-y-6">
                        <div className="bg-white rounded-[3rem] p.8 shadow-sm border border-gray-100">
                            <h3 className="text-xl font-black text-gray-800 mb-6 uppercase tracking-wider text-xs">Select Payment Method</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {paymentMethods.map((method) => {
                                    const Icon = method.icon;
                                    const isActive = paymentMethod === method.id;

                                    return (
                                        <button
                                            key={method.id}
                                            onClick={() => setPaymentMethod(method.id)}
                                            className={`flex items-center gap-5 p-6
                                                rounded-[2rem] border-4 transition-all text-left
                                                ${isActive 
                                                    ? 'border-indigo-600 bg-indigo-50 shadow-xl shadow-indigo-50'
                                                    : 'border-gray-50 bg-gray-50 hover:bg-white hover:border-gray-100'}
                                                `}
                                        >
                                            <div className={`p-4 rounded-2xl ${isActive ? 'bg-indigo-600 text-white': 'bg-white text-indigo-600 shadow-sm'}`}>
                                                <Icon className="w-6 h-6"/>
                                            </div>
                                            <div>
                                                <p className="font-black text-gray-800 text-lg leading-none">{method.name}</p>
                                                <p className="text-[10px] text-gray-400 uppercase font-black tracking-widest mt-1">Secure Tranction</p>
                                            </div>
                                            {isActive && (
                                                <CheckCircleIcon className="w-8 h-8 text-indigo-600 ml-auto"/>
                                            )}

                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                        
                        {paymentMethod === 'cash' && (
                            <div className="bg-white rounded-[3rem] p-8
                                shadow-sm border border-gray-100 animate-in
                                slide-in-from-top-4">
                                <div className="flex items-center justify-between mb-8">
                                    <h3 className="text-xs font-black text-gray-400
                                        uppercase tracking-widest">
                                        Cash Reconciliation
                                    </h3>
                                    <span className="text-green-600 bg-green-50 px-4
                                        py-1 rounded-full text-[10px] font-black uppercase">
                                        Change Calculation
                                    </span>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                    <div className="space-y-3">
                                        <label className="text-xs font-black text-gray-400 uppercase tracking-widest px-2">
                                            Cash Recieved
                                        </label>
                                        <div className="relative">
                                            <span className="absolute left-6 top-1/2 -translate-y-1/2 text-2xl font-black text-gray-400">$</span>
                                            <input type="number" 
                                                value={valueRecieved}
                                                onChange={(e) => setValueRecieved(e.target.value)}
                                                className="w-full bg-gray-50 border-4
                                                border-gray-50 rounded-3xl pl-12 pr-6 text-3xl font-black
                                                text-gray-800 focus:bg-white focus:border-indigo-600
                                                transition-all outline-none"
                                                placeholder="Enter amount received"
                                            />
                                        </div>
                                    </div>
                                    <div className="flex flex-col justify-between items-center 
                                        bg-gray-50 rounded-[2.5rem] border-2 border-dashed border-gray-200">
                                        <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Change</p>
                                        <p className={`text-5xl font-black ${amountRecieved <
                                                total ? 'text-green-500'
                                                : 'text-red-600'}`}>
                                            ${Math.max(0,amountRecieved -total).toFixed(2)}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/**Right : Summary */}
                    <div className="lg:col-span-5 flex flex-col gap-6">
                        <div className="bg-white rounded-[3rem] p-8 shadow-sm
                            border border-gray-100 flex-1 flex flex-col min-h-[400px]">
                            <h3 className="text-xs font-black text-gray-400
                                uppercase tracking-widest mb-6">Order Summary</h3>
                                <div className="flex-1 space-y-4 overflow-y-auto pr-2 custom-scrollbar">
                                {items.map(item => (
                                    <div 
                                        key={item.product.id}
                                        className="flex justify-between items-center group"
                                        >
                                            <div className="flex items-center gap-4">
                                                <div className="w-10 h-10 bg-gray-50 rounded-xl
                                                    flex items-center justify-center font-black
                                                    text-xs text-gray-400">
                                                    {item.quantity}x
                                                </div>
                                                <span className="text-sm font-black text-gray-800">
                                                    {item.product.name}
                                                </span>
                                            </div>
                                        <span className="font-black text-gray-800">
                                            ${(item.product.price * item.quantity).toFixed(2)}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-8 pt-8 border-t-4 border-dashed
                                border-gray-50 pace-y-4">
                                <span>Subtotal</span>
                                <span>${total.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-gray-800 font-black text-xl pt-2">
                                <span>Total To Pay</span>
                                <span className="text-3xl text-indigo-600">
                                    ${total.toFixed(2)}
                                </span>
                            </div>
                            <button 
                                onClick={() => onConfirm({
                                    methods : paymentMethod,
                                    amountRecieved}
                                )}
                                className="w-full bg-indigo-600 text-white
                                py-6 rounded-3xl font-black text-xl shadow-2xl 
                                shadow-indigo-100 transition-all hover:bg-indigo-700
                                disabled:opacity-30 active:scale-[0.98] mt-4 uppercase
                                tracking-widest"
                                disabled={paymentMethod === 'cash' && amountRecieved < total}
                            >
                                Confirm Transaction
                            </button>
                        </div>
                    </div>
                </div>
            </div>  
        </div>
    );
};

export default CheckOutLayout;