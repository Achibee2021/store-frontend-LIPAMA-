const POSWorkSpace = (
    {onAddToCart, products, selectedCategoryID, cart}
) => {

    const filtereProducts = products.filter(product => 
        
       selectedCategoryID === null || product.category_id === selectedCategoryID
    );
    return(
        <div className="flex-1 h-full flex flex-col overflow-hidden
                    bg-[#F8F9FD]">
            <div className="px-8 pt-8 pb-4 flex items-cente justify-between shrink-0">
                <div>
                    <h2 className="text-2xl font-black text-gray-800">Available Article</h2>
                    <p className="text-sm text-gray-400 font-medium">Select items to add to current order</p>
                </div>
                <div className="text-right">
                    <span className="bg-white px-4 py-2 rounded-xl border
                    border-gray-100 text-xs font-bold text-gray-500 shadow-sm">
                        Showing {filtereProducts.length} items
                    </span>
                </div>
            </div>

            {/**Scrollable Product */}
            <div className="flex-1 overflow-y-auto px-8 pb-8 custom-scrollbar">
                {filtereProducts.length > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-5">
                        {filtereProducts.map((cardData) => {
                            const quantityInCart = cart[cardData.id]?.quantity || 0;
                            const price = Number(cardData.price)

                            const isLimitReached = quantityInCart >= cardData.stock_quantity;
                            const isOutOfStockInitialy = cardData.stock_quantity <=0;

                            return (
                                <div
                                    key={cardData.id}
                                    onClick={() => !isLimitReached && onAddToCart(cardData)}
                                    className={`group relative p-5 rounded-[2rem] 
                                         border-2 transition-all duration-300
                                         flex  flex-col justify-between h-48 
                                        ${isLimitReached ? 
                                            'bg-gray-50 border-gray-100 opacity-60 cursor-not-allowed'
                                            :'bg-white border-transparent cursor-pointer hover:shadow-2xl hover:shadow-indigo-100 hover:border-indigo-400 hover:-translate-y-1'
                                        }`}
                                    title={isLimitReached ? "Stock limit reached" : `Click to add ${cardData.name}`}
                                >
                                    {/**Product Infos */}
                                    <div className="relative">
                                        <div className="flex justify-between items-start mb-2">
                                            <div className="font-black text-gray-800 text-lg leading-tight line-clamp-2 pr-2">
                                                {cardData.name}
                                            </div>
                                            {quantityInCart > 0 && (
                                                <span className="bg-indigo-600 text-white text-[10px]
                                                 w-6 h-6 flex items-center justify-center
                                                 rounded-full font-black shrink-0 animate-in zoom-in">
                                                    {quantityInCart}
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    {/**Bottom Info */}
                                    <div className="mt-auto">
                                        <div className="text-2xl font-black text-indigo-600 mb-2">
                                            <span>{price.toFixed(2)}</span>
                                        </div>

                                        <div className="flex items-center justify-between border-t
                                            border-gray-50 pt-3">
                                            <span className={`text-[10px] font-black uppercase tracking-wider
                                                ${isLimitReached ? 'text-red-500': 'text-gray-400'}`}>
                                                {isLimitReached ?
                                                    (isOutOfStockInitialy ? 'Sold Out':'Max Reached'):
                                                    `Stock : ${cardData.stock_quantity - quantityInCart}`}
                                            </span>
                                            {!isLimitReached && (
                                                <div className="bg-indigo-50 text-indigo-600 p-1.5 rounded-lg
                                                    group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                                                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 4v16m8-8H4"/>
                                                        </svg>
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                </div>
                            );
                        })}
                    </div>
                ): (
                    <div className="h-full flex flex-col items-center
                        justify-center text-center p-20 bg-white
                         rounded-[3rem] border border-dashed border-gray-200">
                        <div className="bg-gray-50 p-6 rounded-full mb-4">
                            <svg className="w-12 h-12 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 211-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold text-gray-800"> No Article Founds</h3>
                        <p className="text-gray-400 max-w-xs mx-auto mt-2">No products for this categories. Select another one</p>
                    </div>
                )}
                
            </div>
        </div>
    );
};

export default POSWorkSpace;