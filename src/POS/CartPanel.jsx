import { CreditCardIcon, MinusCircleIcon, MinusIcon, PlusCircleIcon, PlusIcon, ShoppingCartIcon, TrashIcon } from "@heroicons/react/24/solid";

const CartPanel = ({
    cart = {},
    onIncrement,
    onDecrement,
    onRemove,
    onCheckout
}) => {
    const items = Object.values(cart);

    const total = items.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
    );

    return (
        <aside className="w-80 lg:w-96 bg-white border-1 border-gray-100 flex flex-col shrink-0 h-full overflow-hidden">
            {/**Cart Header */}
            <div className="p-6 border-b border-gray-50 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-3">
                    <div className="bg-indigo-600 p-2 rounded-xl shadow-lg shadow-indigo-100">
                        <ShoppingCartIcon className="w-5 h-5 text-white"/>
                    </div>
                    <h2 className="text-xl font-black text-gray-800 tracking-tight">Cart</h2>
                </div>
                <span className="bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full text-xs font-black">
                    {items.length} Items
                </span>
            </div>
            {/**Scrollable Items List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
                {items.length === 0 ? (
                    <div className=" h-full flex flex-col items-center justify-center text-gray-300">
                        <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                            <ShoppingCartIcon className="w-20 h-20 text-gray-200"/>
                        </div>
                        <p className="text-gray-400 font-bold"> Cart is empty</p>
                        <p className="text-xs text-gray-300 mt-1">Start Adding article to begin</p>
                    </div>
                ) : (
                    items.map(({product, quantity}) => (
                        <div 
                            key={product.id}
                            className="bg-white p-4 rounded-2xl border
                                border-gray-100 hover:border-indigo-100 transition-all group">
                            <div className="flex justify-between items-start mb-3">
                                <div className="flex-1 mr-2">
                                    <p className="font-black text-gray-800 text-sm leading-tight line-clamp-1">{product.name}</p>
                                </div>
                                
                                <button onClick={() => onRemove(product.id)}
                                    className="p-1.5 text-gray-300 hover:text-red-500
                                     hover:bg-red-50 rounded-lg transition-all">
                                    <TrashIcon className="w-4 h-4"/>
                                </button>
                            </div>

                            <div className="flex items-center justify-between">
                                <span className="text-lg font-black text-gray-800">${(product.price * quantity).toFixed(2)}</span>
                                <div className="flex items-center bg-gray-50 rounded-xl p-1 gap-1 border border-gray-100">
                                    <button 
                                        onClick={() => onDecrement(product.id)}
                                        className="p-1.5 hover:bg-white rounded-lg text-gray-400 hover:text-gray-600 transition-all shadow-sm hover:shadow"
                                    >
                                        <MinusCircleIcon className="w-5 h-5"/>
                                    </button>
                                    <span className="w-8 text-center font-black text-sm text-gray-800">{quantity}</span>

                                    <button 
                                        onClick={() => onIncrement(product.id)}
                                        className="p-1.5 hover:bg-white rounded-lg text-indigo-500 transition-all shadow-sm hover:shadow"
                                    >
                                        <PlusCircleIcon className="w-5 h-5"/>
                                    </button>
                                </div>
                            </div>

                        </div>
                    ))
                )}
            </div>
                {/**Cart Footer /Checkout */}
                <div className="p-6 bg-gray-50/50 border-t border-gray-100 shrink-0">
                    <div className="space-y-2 mb-6">
                        <div className="flex justify-between items-center text-gray-400 text-xs font-black uppercase tracking-widest">
                            <span>Subtotal</span>
                            <span>${total.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between items-center text-gray-400 text-xs font-black uppercase tracking-widest">
                            <span>Tax (0%)</span>
                            <span>$0.00</span>
                        </div>
                        <div className="pt-2 flex justify-between items-center">
                            <span className="text-gray-800 font-back text-sm uppercase"> Big Total</span>
                            <span className="text-3xl font-black text-indigo-600">${total.toFixed(2)}</span>
                        </div>
                    </div>

                    <button 
                        onClick={onCheckout}
                        disabled={items.length === 0}
                        className="w-full bg-indigo-600 text-white py-4
                         rounded-2xl font-black text-lg hover:bg-indigo-700
                        disabled:opacity-30 disabled:cursor-not-allowed
                        shadow-xl shadow-indigo-100 transition-all
                        active:scale-[0.98] flex items-center justify-center gap-3"
                    >
                        <CreditCardIcon className="w-6 h-6"/>
                        Chekout
                    </button>
                </div>
            
        </aside>
    );
};

export default CartPanel;