import React, { useState } from 'react';
import { X, Check, Loader } from 'lucide-react';

export const PaymentModal = ({ onClose, onVerify }) => {
    const [code, setCode] = useState('');
    const [verifying, setVerifying] = useState(false);
    const [error, setError] = useState('');

    const handleVerify = () => {
        if (code.length < 10) {
            setError('Please enter a valid M-Pesa code (e.g., QWE123456)');
            return;
        }

        setVerifying(true);
        setError('');

        // Simulate API verification delay
        setTimeout(() => {
            setVerifying(false);
            // For trial, we accept any 10+ char code
            onVerify();
        }, 1500);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6 relative animate-fade-in">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
                >
                    <X size={24} />
                </button>

                <div className="text-center mb-6">
                    <div className="bg-blue-100 text-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                        <LockIcon />
                    </div>
                    <h2 className="text-2xl font-bold mb-2">Unlock Premium</h2>
                    <p className="text-gray-600">
                        Get access to exclusive templates, remove watermarks, and more!
                    </p>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 mb-6">
                    <h3 className="font-bold text-sm text-gray-700 mb-2 uppercase tracking-wide">How to Pay</h3>
                    <ol className="list-decimal list-inside text-sm text-gray-600 space-y-2">
                        <li>Go to M-Pesa on your phone</li>
                        <li>Select <strong>Lipa na M-Pesa</strong> &gt; <strong>Buy Goods</strong></li>
                        <li>Enter Till Number: <strong className="text-black">123456</strong></li>
                        <li>Enter Amount: <strong className="text-black">KES 250</strong></li>
                        <li>Enter your PIN and send</li>
                    </ol>
                </div>

                <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Enter M-Pesa Transaction Code
                    </label>
                    <input
                        type="text"
                        value={code}
                        onChange={(e) => setCode(e.target.value.toUpperCase())}
                        placeholder="e.g. QWE123456"
                        className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                    />
                    {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
                </div>

                <button
                    onClick={handleVerify}
                    disabled={verifying || !code}
                    className="w-full btn btn-primary py-3 flex items-center justify-center gap-2"
                >
                    {verifying ? (
                        <>
                            <Loader size={18} className="animate-spin" /> Verifying...
                        </>
                    ) : (
                        <>
                            <Check size={18} /> Verify & Unlock
                        </>
                    )}
                </button>

                <p className="text-center text-xs text-gray-400 mt-4">
                    Trial Mode: Enter any 10-character code to unlock.
                </p>
            </div>
        </div>
    );
};

const LockIcon = () => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
    >
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
        <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
    </svg>
);
