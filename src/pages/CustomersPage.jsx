import React, { useEffect, useRef, useState } from "react";
import { createCustomers, getCustomers, removeCustomers, updateCustomers } from "../api/customersApi";
import { PencilSquareIcon, PlusCircleIcon, TrashIcon} from "@heroicons/react/24/solid";
import {confirmDialog, ConfirmDialog} from 'primereact/confirmdialog';
import {Toast} from 'primereact/toast';
import 'primereact/resources/themes/lara-light-indigo/theme.css';
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';



const CustomersPage = () => {

    const toast = useRef(null);

    {/*Confirm dialog for yes*/}

    const accept = async (id) => {
        
        try
            {await removeCustomers(id);
             setCustomers(prev =>prev.filter(custom => custom.id !== id));
            toast.current?.show({
                severity: 'success', 
                summary: ' Customer Deleted', 
                detail:'Customer removed with success', 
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

   
    const [customers, setCustomers] = useState([]);
    const [selectedCustomers, setSelectedCustomers] = useState(null);
    const [showForm, setShowForm] = useState(false);
    const [isEditing, setIsEditing] = useState(false);

    const [formData, setFormData] = useState({
        'name' : "",
        'phone': "",
        'email': "",
        'address': ""
    });

    
        /* Add Mode : clears Current data and opens the form */
        const handleAddClick = () => {
            setSelectedCustomers(null);
            setShowForm(true);
            setIsEditing(false)
        };
    
        /* Edit Mode: Loads existing data opens the form */
        const handleEditClick = (customers) => {
            setSelectedCustomers(customers);
            setFormData({name:customers.name, 
                phone:customers.phone,
                email:customers.email,
                address:customers.address});
            setShowForm(true);
            setIsEditing(true);
        }
    
        const handleDeleteClick = (id) => {
            confirmDialog({
                message : "Did you want to really delete this customer",
                header: "Delete Customer",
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
            setSelectedCustomers(null);
            setFormData({name:"", 
                    phone:"",
                    email:"",
                    address:""});
        };
    
       
    
        const handleChange = (e) => {
            const {name, value} = e.target;
            setFormData(prev => ({...prev, [name]: value,}));
        };
    
        
        const handleSubmit = async (e) => {
            e.preventDefault();
            
            try {
                if (isEditing) {
                    const response = await updateCustomers(selectedCustomers.id, formData)
                    setCustomers(prev => 
                        prev.map(custom => custom.id === response.data.id ? response.data : custom)
                    ); 
                } else {
                        const response = await createCustomers(formData);
                        setCustomers([...customers, response.data])  
                }
                
                closeForm ();
            } catch (err){
            console.log(err);
            }
        };


   
        useEffect(() => {
            getCustomers()
            .then(res => setCustomers(res.data))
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
                            Customers 
                            <span className="text-indigo-600">({customers.length})</span>
                        </h1>

                        {/*Add Button*/}
                        <button onClick={handleAddClick}
                            className=" flex items-center gap-2 bg-indigo-600 px-4 py-2 text-white rounded-lg shadow hover:bg-indigo-700 transition"
                        >
                            <PlusCircleIcon className="w-6 h-6"/>
                            Add Customers
                        </button>
                    </div>

                    {/**FORM */}
                    {
                        showForm && (
                            <div className="bg-white p-6 sm:p-8 shadow-lg rounded-xl mb-8 my-8 border-gray-200">
                                <h2 className="text-2xl font-bold mb-1 text-indigo-700">
                                    {isEditing ? 'Edit customer': 'Add Customer'}
                                </h2>
                                <p className="text-gray-600 mb-6">
                                    {isEditing 
                                    ? "Update the selected customer's information" 
                                    : "Fill in customer details to ad them to the system"}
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
                                        placeholder="Customer name"
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-seminbold mb-1">
                                        phone
                                    </label>
                                    <input 
                                        type="tel"
                                        name="phone"
                                        required
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="w-full border px-3 py-2 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-400"
                                        placeholder="Customer phone number"
                                    />
                                </div>
                                <div className="mb-4">
                                    <label className="block text-gray-700 font-semibold mb-1">
                                        Email
                                    </label>
                                    <input 
                                        type="email"
                                        name="email"
                                        id="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full border px-3 py-2 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-400"
                                        placeholder="example@gmail.com"
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-1">
                                        Address
                                    </label>
                                    <input 
                                        type="text"
                                        name="address"
                                        value={formData.address}
                                        onChange={handleChange}
                                        className="w-full border px-3 py-2 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-400"
                                        placeholder="address name"
                                    />
                                </div>

                                <div className="col-span-1 md:col-span-2 flex justify-end gap-4 mt-4">
                                    <button 
                                        className="px-4 py-2 bg-green-600 text-white rounded-lg shadow hover:bg-green-700"
                                        type="submit">
                                            {isEditing ? 'Update' : 'Add Customer'}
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
                            <th className="px-6 text-left text-gray-600 font-semibold">phone</th>
                            <th className="px-6 text-left text-gray-600 font-semibold">Email</th>
                            <th className="px-6 text-left text-gray-600 font-semibold">Address</th>
                            <th className="px-6 text-left text-gray-600 font-semibold">Update</th>
                            <th className="px-6 text-left text-gray-600 font-semibold">Delete</th>
                           </tr>
                        </thead>
                        <tbody>
                            {customers.length === 0 ? (
                                <tr>
                                    <td colSpan={6}
                                        className="text-center py-6 text-gray-500 italic">
                                        No customers yt. Click "Add Customer " to begin.
                                    </td>
                                </tr>
                            ) : (
                                customers.map((custom, index) =>
                                    <tr key={custom.id} 
                                        className="border-t hover:bg-gray-50">
                                        <td className="p-4">{custom.name}</td>
                                        <td className="p-4">{custom.phone}</td>
                                        <td className="p-4">{custom.email}</td>
                                        <td className="p-4">{custom.address}</td>
                                        <td className="p-4 text-center">
                                            {/*Edit button*/}
                                            <button
                                                onClick={() => handleEditClick(custom)}
                                                className="text-indigo-600 hover:text-indigo-900"
                                                title="Edit Customers"
                                                
                                                
                                            >
                                                <PencilSquareIcon className="w-6 h-6" />
                                            </button>
                                        </td>

                                        <td className="p-4 text-center">
                                            {/*Delete button*/}
                                            <button
                                                onClick={() => handleDeleteClick(custom.id)}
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

export default CustomersPage;