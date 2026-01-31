import React, {useEffect, useRef, useState} from "react";
import {useReactToPrint} from "react-to-print"
import "../receipt.css"
import { ArrowPathIcon, CheckCircleIcon, PrinterIcon } from "@heroicons/react/24/solid";

const Divider = () => (
        <div className="border-t border-dashed my-2" />
    );

const ReceiptView = ({receipt, onNewSale, autoPrint = false}) => {

    

    const receiptRef = useRef(null);

    const handlePrint = useReactToPrint({
        contentRef: receiptRef,
        documentTitle: `Receipt_${receipt?.id}`,
        removeAfterPrint: true,
    }); 

    useEffect(() => {
        if (autoPrint && receipt) {
            handlePrint()
        }
    }, [autoPrint, receipt]);

    if (!receipt){
        return <p className="p-20 text-center font-black text-gray-300
            uppercase tracking-widest">Loading receipt.......</p>
    }

    return (
        <div className="w-full h-full flex flex-col bg-gray-50 no-print">
            <div className="flex-1 overflow-y-auto flex justify-center p-6">
                <div className="w-full max-w-sm">
                    {/* RECEIPT*/ }
                    <div ref={receiptRef} 
                        className="relative bg-white shadow-2xl rounded-[2.5rem]
                            p-8 font-momo text-sm text-gray-800 border border-gray-100">
                    <div className="text-center mb-6">
                        <div className="bg-green-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                            <CheckCircleIcon className="w-10 h-10 text-green-500"/>
                        </div>
                        <h2 className="text-xl font-black uppercase tracking-tight">Payment Successfull</h2>
                        <p className="text-[10px] text-gray-400 font-bold mt-1 uppercase tracking-widest">
                            Receipt #{receipt.id}
                        </p>
                        <p className="text-[10px] text-gray-400 mt-1">
                            {new Date(receipt.sale_date).toLocaleString()}
                        </p>
                    </div>

                    <Divider />

                    <div className="space-y-1 text-[11px] font-bold uppercase tracking-wider text-gray-500">
                        <p className="flex justify-between">
                            <span>Cashier:</span> 
                            <span>{receipt.cashier_name ?? "-"}</span>
                        </p>
                        <p className="flex justify-between">
                            <span>Method:</span>
                            <span>{receipt.payment_method.toUpperCase()}</span>
                        </p>
                    </div>

                    <Divider />

                    <div className="space-y-3">
                        {receipt.sales_items?.map((item, idx) => (
                            <div key={idx} className="flex justify-between gap-4">
                                <span className="flex-1 leading-tight">
                                    {item.quantity} x {item.product_name}
                                </span>
                                <span className="font-bold">
                                    ${Number(item.line_total).toFixed(2)}
                                </span>
                            </div>
                        ))}
                    </div>

                    <Divider />

                    <div className="space-y-2">
                        <div className="flex justify-between font-black text-lg">
                            <span>Total</span>
                            <span>${Number(receipt.total_amount).toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-xs text-gray-500 font-bold">
                            <span>Paid</span>
                            <span>${Number(receipt.amount_received).toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-xs text-gray-500 font-bold">
                            <span>Change</span>
                            <span>${Number(receipt.change_amount).toFixed(2)}</span>
                        </div>
                    </div>
                    <div className="mt-8 text-center text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                        {receipt.footer ?? "Thank you for your purchase"}
                    </div>
                </div>
            </div>
        </div>

        
        {/**ACTIONS */}
        <div className="stricky bottom-0 bg-gray-50 border-t p-4">
            <div className="flex gap-3 max-w-sm mx-auto">
                <button 
                    onClick={handlePrint}
                    className="flex-1 bg-gray-900 text-white py-4
                    rounded-2xl font-black uppercase
                    tracking-widest flex items-center justify-center
                    gap-2 hover:bg-black"
                >
                    <PrinterIcon className="w-5 h-5"/>
                    Print
                </button>

                <button 
                    onClick={onNewSale}
                    className="flex-1 bg-indigo-600 text-white py-4
                    rounded-2xl font-black uppercase
                    tracking-widest flex items-center justify-center
                    gap-2 shadow-xl hover:bg-indigo-700"
                >
                    <ArrowPathIcon className="w-5 h-5"/>
                    New Sale
                </button>
            </div>
        </div>
    </div>   
    );
};

export default ReceiptView;