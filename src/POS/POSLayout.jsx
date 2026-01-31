import { useState, useEffect } from "react";
import CartPanel from "./CartPanel";
import POSNavbar from "./POSNavbar";
import POSSidebar from "./POSSidebar";
import POSWorkSpace from "./POSWorkspace";
import { getProducts } from "../api/productsApi";
import CheckOutLayout from "./ChekOutLayout";
import { createSales } from "../api/salesApi";
import ReceiptView from "./ReceiptView";
import { CheckCircleIcon } from "@heroicons/react/24/solid";

const POSLayout = () => {

    const [productsWorkSpace, setProductsWorkSpace] = useState([]);
    const [selectedCategoryID, setSelectedCategoryID] = useState(null)
    const [cart, setCart] = useState({})
    const [view, setView] = useState('grid')
    const [receipt, setReceipt] = useState(null)
    const [lastReceipt, setLastReceipt] = useState(null)
    
    
    useEffect(() =>{
        getProducts()
        .then(res => setProductsWorkSpace(res.data))
        .catch(err => console.log(err));
    }, []);

   
    const items = Object.values(cart);

    const total = items.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
    );

    const onSelectedCategory = (categoryID) => {
        setSelectedCategoryID(categoryID)
    }
   
    const onAddProduct = (products) => {
        setCart(prev => {
            const existingProduct = prev[products.id];
            const actualQuantity = existingProduct?.quantity || 0;
            if (actualQuantity >= products.stock_quantity) return prev;

            return {
                ...prev,
                [products.id ]:{
                    product : {'id':products.id, 'name': products.name,
                    'price':products.price},
                    quantity: actualQuantity + 1
                }
            };
        });
    };

    const onIncrement = (productID) => {
        setCart(prev => {
                return {
                    ...prev,
                    [productID]: {
                        ...prev[productID],
                        quantity: prev[productID].quantity + 1,
                    }
                };
        });
    }

    const onDecrement = (productID) => {
        setCart(prev => {
            if (!prev[productID]) return prev;
            const currentItem = prev[productID];

            if (currentItem.quantity <=1){
                const newCart = {...prev};
                delete newCart[productID];
                return newCart
            }
            return {
                ...prev,
                [productID]:{
                    ...currentItem,
                    quantity : currentItem.quantity - 1
                }
            };

        });
    };

    const onRemove = (productID) => {
        setCart(prev => {
            const newCart = {...prev};
            delete newCart[productID];
            return newCart
        });
    }

    const handleConfirmTransaction = async (paymentData) => {
        const {methods, amountRecieved} = paymentData

        const finalAmountRecieved = 
        methods === 'cash' ? amountRecieved : total;

        const change = 
        methods === 'cash' ? finalAmountRecieved - total : 0;

        const salePayload = {
        payment_method:methods,
        amount_received:finalAmountRecieved,
        change_amount:change,
        total_amount:total,
        status: 'completed',
        customer_id:8,
        sales_items: items.map(item => ({
            product_name:item.product.name,
            product_id:item.product.id,
            unit_price: item.product.price,
            quantity: item.quantity,
            line_total: item.product.price * item.quantity
            }))
        };
        
        try {
            const response = await createSales(salePayload);
            setReceipt(response.data);
            setLastReceipt(response.data)
            setView('receipt');
        }
        catch (error) {
            console.error("Sale failed", error);
            alert('transaction failed');
        }
    };

    return (
        <div className="h-screen flex flex-col bg-white overflow-hidden font-sans">
            <POSNavbar lastReceipt={lastReceipt}
                onReprint={(reprintedReceipt) => {
                    setReceipt(reprintedReceipt);
                    setView("receipt")
                }}
            />

            <div className="flex flex-1 overflow-hidden">
                {/** Sidebar */}
                {view === 'grid' && (
                    <POSSidebar onSelectedCategory={onSelectedCategory}/>
                )}

                {/**content Area */}
                <main className="flex-1 h-full overflow-hidden">                                                    
                    {view === 'grid' && (
                        <POSWorkSpace cart={cart} 
                            products={productsWorkSpace} 
                            selectedCategoryID={selectedCategoryID} 
                            onAddToCart={onAddProduct}/>
                    )}
                    {view === "checkout" && (
                        <CheckOutLayout cart={cart} 
                            total={total} 
                            onBack={() =>setView('grid')} 
                            onConfirm={handleConfirmTransaction} />
                    )}

                    {view === 'receipt' && (
                        <ReceiptView receipt={receipt}
                            onPrint={() => alert("PDF coming next")}
                            onNewSale={() => {
                            setReceipt(null);
                            setView('grid')
                            setCart({})
                    }}/>
                )}

                </main>
                {/**Cart Panel */}

                {view !== "receipt" ? (
                    <CartPanel cart={cart} 
                        onDecrement={onDecrement} 
                        onIncrement={onIncrement} 
                        onRemove={onRemove} 
                        onCheckout={() => setView('checkout') }/>
                    ): (
                        <div className="w-80 lg:w-96 border-l bg-gray-50
                            flex items-center justify-center p-12 text-center opacity-20">
                            <div className="space-y-4">
                                <CheckCircleIcon className="w-16 h-16 mx-auto text-green-500"/>
                                <p className="font-black uppercase tracking-widest text-xs">Transaction Locked</p>
                            </div>
                        </div>
                    )}
            </div>
        </div>
    );
};

export default POSLayout;