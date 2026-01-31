import React, { useEffect, useRef, useState } from "react";
import { createProducts, getCategories, getProducts, updateProducts, removeProducts, getSuppliers } from "../api/productsApi";
import { PencilSquareIcon, PlusCircleIcon, TrashIcon} from "@heroicons/react/24/solid";
import {confirmDialog, ConfirmDialog} from 'primereact/confirmdialog';
import {Toast} from 'primereact/toast';
import 'primereact/resources/themes/lara-light-indigo/theme.css';
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';



const ProductsPage = () => {

    const [products, setProducts] = useState([]);
    const [selectedProducts, setSelectedProducts] = useState(null);
    const [categories, setCategories] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [suppliers, setSuppliers] = useState([]);

    const [formData, setFormData] = useState({
        'name' : "",
        'price': "",
        'stock_quantity': "",
        'category_id': "",
        'supplier_id':"",
        'barcode':'',
        'cost_price':''
    });

    const getCategoryName = (categoryID) =>{
        const catName = categories.find(cat => cat.id === categoryID);
        return catName ? catName.name : 'Unkown';
    }

    const getSupplierName = (supplierID) =>{
        const supplierName = suppliers.find(s => s.id === supplierID);
        return supplierName ? supplierName.name : 'Unkown';
    }

    const toast = useRef(null);

    {/*Confirm dialog for yes*/}

    const accept = async (id) => {
        
        try
            {await removeProducts(id);
             setProducts(prev =>prev.filter(prod => prod.id !== id));
            toast.current?.show({
                severity: 'success', 
                summary: ' Product Deleted', 
                detail:'Product removed with success', 
                life:3000,
                className:'border-l-4 border-green-500'
            });
        } catch (err) {
            toast.current?.show({
                severity: 'error', 
                summary: 'Error', 
                detail:'Could not delete', 
                life:3000,
                className:'border-l-4 border-red-500'
            });
        }
    };
    
    {/**confirm dialog fo no */}

    const reject = () => {
        toast.current.show({
            severity: 'warn', 
            summary: 'Cancelled', 
            detail:'Deletion cancelled', 
            life:3000,
            className:'border-l-4 border-green-500'
        });

    };

   
   

    
        /* Add Mode : clears Current data and opens the form */
        const handleAddClick = () => {
            setSelectedProducts(null);
            setShowForm(true);
            setIsEditing(false)
        };
    
        /* Edit Mode: Loads existing data opens the form */
        const handleEditClick = (products) => {
            setSelectedProducts(products);
            setFormData({name:products.name, 
                price:products.price,
                cost_price:products.cost_price,
                barcode:products.barcode,
                stock_quantity:products.stock_quantity,
                category_id:products.category_id,
                supplier_id:products.supplier_id});
            setShowForm(true);
            setIsEditing(true);
        }
    
        const handleDeleteClick = (id) => {
            confirmDialog({
                message : "Did you want to really delete this product",
                header: "Delete Product",
                icon: "pi pi-exclamation-triangle text-yellow-500 text-2xl",
                acceptLabel: "Yes, Delete",
                rejectLabel: "Cancel",
                defaultFocus: 'reject',
                position: 'top',
                acceptClassName: "p-button-danger p-button-sm",
                rejectClassName: "p-button-secondary p-button-sm",
                accept: () => accept(id),
                reject
            });
        };
    
        const closeForm = () => {
            setShowForm(false);
            setSelectedProducts(null);
            setFormData({name:'', 
                price:'',
                stock_quantity:'',
                barcode:'',
                cost_price:'',
                category_id:'',
                supplier_id:''});
        };
    
       
    
        const handleChange = (e) => {
            const {name, value} = e.target;
            setFormData(prev => ({...prev, [name]: value,}));
        };
    
        
        const handleSubmit = async (e) => {
            e.preventDefault();
            
            try {
                if (isEditing) {
                    const response = await updateProducts(selectedProducts.id, formData)
                    setProducts(prev => 
                        prev.map(prod => prod.id === response.data.id ? response.data : prod)
                    ); 
                } else {
                        const response = await createProducts(formData);
                        setProducts([...products, response.data])  
                }
                
                closeForm ();
            } catch (err){
            console.log(err);
            }
        };

        useEffect(() => {
            getCategories()
            .then(res => setCategories(res.data))
            .catch(err => console.log(err));
        }, []);

        useEffect(() => {
            getSuppliers()
            .then(res => setSuppliers(res.data))
            .catch(err => console.log(err));
        }, []);

   
        useEffect(() => {
            getProducts()
            .then(res => setProducts(res.data))
            .catch(err => console.error(err));
        }, []);

        return (
            <div className="p-10 bg-gray-50 min-h-screen">
                <Toast ref={toast}/>
                <ConfirmDialog 
                    className="rounded-xl shadow-xl"
                    breakpoints={{'960px': '75vw', '640px': '920vw'}} />

                <div className="max-w-5xl mx-auto ">
                    {/** HEADER */}
                    <div className="flex justify-between items-center mb-8">
                        <h1 className="text-4xl font-extrabold text-gray-800">
                            Products 
                            <span className="text-indigo-600">({products.length})</span>
                        </h1>

                        {/*Add Button*/}
                        <button onClick={handleAddClick}
                            className=" flex items-center gap-2 bg-indigo-600 px-4 py-2 text-white rounded-lg shadow hover:bg-indigo-700 transition"
                        >
                            <PlusCircleIcon className="w-6 h-6"/>
                            Add Products
                        </button>
                    </div>

                    {/**FORM */}
                    {
                        showForm && (
                            <div className="bg-white p6 sm: p-8 shadow-lg rounded-xl mb-8 my- 8 border-gray-200">
                                <h2 className="text-2xl font-bold mb-1 text-indigo-700">
                                    {isEditing ? 'Edit product': 'Add product'}
                                </h2>
                                <p className="text-gray-600 mb-6">
                                    {isEditing 
                                    ? "Update the selected product's information" 
                                    : "Fill in product details to ad them to the system"}
                                </p>

                                <form onSubmit={handleSubmit}
                                    className="grid grid-cols-1 md:grid-cols-2 gap-6"
                                >
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-1">
                                        Name
                                    </label>
                                    <input 
                                        type="text"
                                        name="name"
                                        required
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="w-full border px-3 py-2 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-400"
                                        placeholder="product name"
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-seminbold mb-1">
                                        price
                                    </label>
                                    <input 
                                        type="number"
                                        name="price"
                                        required
                                        value={formData.price}
                                        onChange={handleChange}
                                        className="w-full border px-3 py-2 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-400"
                                        placeholder="price"
                                    />
                                </div>
                                <div >
                                    <label className="block text-gray-700 font-semibold mb-1">
                                        StockQuantity
                                    </label>
                                    <input 
                                        type="number"
                                        name="stock_quantity"
                                        value={formData.stock_quantity}
                                        onChange={handleChange}
                                        className="w-full border px-3 py-2 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-400"
                                        placeholder="stock quantity"
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-1">
                                        barcode
                                    </label>
                                    <input 
                                        type="text"
                                        required
                                        name="barcode"
                                        value={formData.barcode}
                                        onChange={handleChange}
                                        className="w-full border px-3 py-2 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-400"
                                        placeholder="barcode"
                                    />
                                </div>
                                 <div>
                                    <label className="block text-gray-700 font-semibold mb-1">
                                        costPrice
                                    </label>
                                    <input 
                                        type="number"
                                        required
                                        name="cost_price"
                                        value={formData.cost_price}
                                        onChange={handleChange}
                                        className="w-full border px-3 py-2 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-400"
                                        placeholder="cost Price"
                                    />
                                </div>
                                 <div>
                                    <label className="block text-gray-700 font-semibold mb-1" htmlFor="category id">
                                        category Name
                                    </label>
                                    <select 
                                        name="category_id"
                                        value={formData.category_id}
                                        onChange={handleChange}
                                        className="w-full border px-3 py-2 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-400"
                                    >
                                        {categories.map(cat => (
                                            <option key={cat.id} value={cat.id}>{cat.name}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-1" htmlFor="supplier id">
                                        supplier Name
                                    </label>
                                    <select 
                                        name="supplier_id"
                                        value={formData.supplier_id}
                                        onChange={handleChange}
                                        className="w-full border px-3 py-2 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-400"
                                    >
                                        {suppliers.map(s => (
                                            <option key={s.id} value={s.id}>{s.name}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="col-span-1 md:col-span-2 flex justify-end gap-4 mt-4">
                                    <button 
                                        className="px-4 py-2 bg-green-600 text-white rounded-lg shadow hover:bg-green-700"
                                        type="submit">
                                            {isEditing ? 'Update' : 'Add Product'}
                                    </button>

                                    <button 
                                        className="px-4 py-2 text-red-600 border border-red-400  rounded-lg hover:bg-red-100"
                                        type="button" onClick={closeForm}>
                                        Cancel
                                    </button>
                                </div>
                        
                            </form>    
                        </div>
                    )}

                {/*Customers List TABLE*/}
                
                <div className="bg-white shadow-lg rounded-xl border border-gray-200 overflow-x-auto">
                    <table className="w-full border-collapse">
                        <thead className="bg-gray-50 border-b">
                           <tr>
                            <th className="px-6 text-left text-gray-600 font-semibold">Name</th>
                            <th className="px-6 text-left text-gray-600 font-semibold">barcode</th>
                            <th className="px-6 text-left text-gray-600 font-semibold">stockQuantity</th>
                            <th className="px-6 text-left text-gray-600 font-semibold">categoryName</th>
                            <th className="px-6 text-left text-gray-600 font-semibold">supplierName</th>
                            <th className="px-6 text-left text-gray-600 font-semibold">price</th>
                            <th className="px-6 text-left text-gray-600 font-semibold">costPrice</th>
                            <th className="px-6 text-left text-gray-600 font-semibold">Update</th>
                            <th className="px-6 text-left text-gray-600 font-semibold">Delete</th>
                           </tr>
                        </thead>
                        <tbody>
                            {products.length === 0 ? (
                                <tr>
                                    <td colSpan={6}
                                        className="text-center py-6 text-gray-500 italic">
                                        No Products yet. Click "Add Product " to begin.
                                    </td>
                                </tr>
                            ) : (
                                products.map((prod, index) =>
                                    <tr key={prod.id} 
                                        className="border-t hover:bg-gray-50">
                                        <td className="p-4">{prod.name}</td>
                                        <td className="p-4">{prod.barcode}</td>
                                        <td className="p-4">{prod.stock_quantity}</td>
                                        <td className="p-4">{getCategoryName(prod.category_id)}</td>
                                        <td className="p-4">{getSupplierName(prod.supplier_id)}</td>
                                        <td className="p-4">{prod.price}</td>
                                        <td className="p-4">{prod.cost_price}</td>
                                        <td className="p-4 text-center">
                                            {/*Edit button*/}
                                            <button
                                                onClick={() => handleEditClick(prod)}
                                                className="text-indigo-600 hover:text-indigo-900"
                                                title="Edit Product"
                                                
                                                
                                            >
                                                <PencilSquareIcon className="w-6 h-6" />
                                            </button>
                                        </td>

                                        <td className="p-4 text-center">
                                            {/*Delete button*/}
                                            <button
                                                onClick={() => handleDeleteClick(prod.id)}
                                                className="text-red-600 hover:text-red-800"
                                            >
                                                <TrashIcon className="w-6 h-6" />
                                            </button>
                                        </td>
                                   </tr>
                                )
                        )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default ProductsPage;