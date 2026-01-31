import { useState } from "react";

const SupervisorPinModal = ({open, onConfirm, onClose}) => {
    const [pin, setPin] = useState("")

    if(!open) return null;

    return (
        <div className="fixed inset-0 bg-black/50
                flex items-center justify-center
                z-50">
            <div className="bg-white rounded-xl p-6 w-80 shadow-xl">
                <h2 className="text-lg font-bold text-center mb-4">
                    Supervisor Authorization
                </h2>

                <input type="password" 
                        value={pin}
                        onChange={(e) => setPin(e.target.value)}
                        placeholder="Enter PIN"
                        className="w-full border rounded px-3
                            py-2 mb-4 text-center"
                />

                <div className="flex gap-3">
                    <button
                        onClick={onClose}
                        className="flex-1 bg-gray-200 py-2 rounded"
                    >
                        Cancel
                    </button>

                    <button 
                        onClick={() => onConfirm(pin)}
                        className="flex-1 bg-indigo-600 text-white py-2 rounded"
                    >
                        Confirm
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SupervisorPinModal;