import React, { useState, useRef } from 'react';
import { Plus, Trash2, Upload, X, Smile, Lock, Unlock } from 'lucide-react';
import EmojiPicker from 'emoji-picker-react';
import SignatureCanvas from 'react-signature-canvas';

export const ReceiptForm = ({
    formData,
    items,
    logo,
    handleInputChange,
    handleItemChange,
    addItem,
    removeItem,
    handleLogoUpload,
    removeLogo,
    handleMpesaPaste,
    setSignature,
    isPremium,
    togglePremium
}) => {
    const [showEmojiPicker, setShowEmojiPicker] = useState(false);
    const sigPad = useRef({});

    const onEmojiClick = (emojiObject) => {
        const event = {
            target: {
                name: 'notes',
                value: formData.notes + emojiObject.emoji
            }
        };
        handleInputChange(event);
        setShowEmojiPicker(false);
    };

    const clearSignature = () => {
        sigPad.current.clear();
        setSignature(null);
    };

    const saveSignature = () => {
        if (!sigPad.current.isEmpty()) {
            setSignature(sigPad.current.getTrimmedCanvas().toDataURL('image/png'));
        }
    };

    return (
        <div className="card">
            <div className="flex justify-between items-center mb-4">
                <h2>Receipt Details</h2>
                <button
                    onClick={togglePremium}
                    className={`btn ${isPremium ? 'btn-primary' : 'btn-secondary'} text-xs`}
                >
                    {isPremium ? <Unlock size={14} /> : <Lock size={14} />}
                    {isPremium ? 'Premium Unlocked' : 'Unlock Premium'}
                </button>
            </div>

            <div className="flex flex-col gap-4 mt-4">
                {/* M-Pesa Paste */}
                <div className="bg-blue-50 p-3 rounded-md border border-blue-100">
                    <label className="text-sm font-bold text-blue-800 mb-1 block">Quick Fill</label>
                    <textarea
                        placeholder="Paste M-Pesa SMS here to auto-fill..."
                        className="text-sm"
                        rows="3"
                        onChange={(e) => handleMpesaPaste(e.target.value)}
                    />
                </div>

                {/* Logo Upload */}
                <div className="logo-upload-section">
                    <label className="block text-sm font-medium mb-2">Business Logo</label>
                    {logo ? (
                        <div className="relative inline-block">
                            <img src={logo} alt="Business Logo" style={{ height: '60px', objectFit: 'contain' }} />
                            <button
                                onClick={removeLogo}
                                className="absolute -top-2 -right-2 bg-error text-white rounded-full p-1 shadow-sm hover:bg-red-600"
                                title="Remove logo"
                            >
                                <X size={14} />
                            </button>
                        </div>
                    ) : (
                        <div className="relative">
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleLogoUpload}
                                className="hidden"
                                id="logo-upload"
                            />
                            <label
                                htmlFor="logo-upload"
                                className="btn btn-secondary w-full cursor-pointer border-dashed"
                            >
                                <Upload size={18} />
                                Upload Logo
                            </label>
                        </div>
                    )}
                </div>

                {/* Branding */}
                <div>
                    <label className="text-sm font-bold mb-2 block">Branding</label>
                    <div className="flex gap-4 mb-2">
                        <div className="flex-1">
                            <label className="text-sm text-gray">Theme Color</label>
                            <div className="flex gap-2 mt-1">
                                <input
                                    type="color"
                                    name="themeColor"
                                    value={formData.themeColor}
                                    onChange={handleInputChange}
                                    className="h-10 w-16 p-1 cursor-pointer"
                                />
                            </div>
                        </div>
                        <div className="flex-1">
                            <label className="text-sm text-gray">Template</label>
                            <select
                                name="template"
                                value={formData.template}
                                onChange={handleInputChange}
                                className="mt-1"
                            >
                                <option value="classic">Classic (Free)</option>
                                <option value="industrial">Industrial (Free)</option>
                                <option value="modern">Modern (Free)</option>
                                <option value="chic" disabled={!isPremium}>Chic (Premium)</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Business Info */}
                <div>
                    <label className="text-sm text-gray">Business Name</label>
                    <input
                        type="text"
                        name="businessName"
                        value={formData.businessName}
                        onChange={handleInputChange}
                        placeholder="e.g. My Awesome Store"
                    />
                </div>

                <div>
                    <label className="text-sm text-gray">Customer Name</label>
                    <input
                        type="text"
                        name="customerName"
                        value={formData.customerName}
                        onChange={handleInputChange}
                        placeholder="e.g. John Doe"
                    />
                </div>

                <div className="flex gap-4">
                    <div className="flex-1">
                        <label className="text-sm text-gray">M-Pesa Code</label>
                        <input
                            type="text"
                            name="mpesaCode"
                            value={formData.mpesaCode}
                            onChange={handleInputChange}
                            placeholder="e.g. QWE123456"
                        />
                    </div>
                    <div className="flex-1">
                        <label className="text-sm text-gray">Date</label>
                        <input
                            type="date"
                            name="date"
                            value={formData.date}
                            onChange={handleInputChange}
                        />
                    </div>
                </div>

                {/* Items */}
                <div className="mt-4">
                    <div className="flex justify-between items-center mb-2">
                        <label className="text-sm font-bold">Items</label>
                    </div>

                    <div className="flex flex-col gap-2">
                        {items.map((item, index) => (
                            <div key={item.id} className="flex gap-2 items-center">
                                <input
                                    type="text"
                                    placeholder="Item description"
                                    value={item.name}
                                    onChange={(e) => handleItemChange(item.id, 'name', e.target.value)}
                                    style={{ flex: 2 }}
                                />
                                <input
                                    type="number"
                                    placeholder="Amount"
                                    value={item.amount}
                                    onChange={(e) => handleItemChange(item.id, 'amount', e.target.value)}
                                    style={{ flex: 1 }}
                                />
                                <button
                                    onClick={() => removeItem(item.id)}
                                    className="text-error hover:text-red-700 p-2"
                                    disabled={items.length === 1}
                                    title="Remove item"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        ))}
                    </div>

                    <button onClick={addItem} className="btn btn-secondary w-full mt-2 text-sm">
                        <Plus size={16} /> Add Item
                    </button>
                </div>

                {/* Financials & Notes */}
                <div className="mt-2 border-t pt-4">
                    <label className="text-sm font-bold mb-2 block">Details</label>
                    <div className="flex gap-4 mb-2">
                        <div className="flex-1">
                            <label className="text-sm text-gray">Tax (%) (Optional)</label>
                            <input
                                type="number"
                                name="tax"
                                value={formData.tax}
                                onChange={handleInputChange}
                                placeholder="0"
                            />
                        </div>
                        <div className="flex-1">
                            <label className="text-sm text-gray">Discount</label>
                            <input
                                type="number"
                                name="discount"
                                value={formData.discount}
                                onChange={handleInputChange}
                                placeholder="0"
                            />
                        </div>
                    </div>

                    <div className="mt-2 relative">
                        <div className="flex justify-between items-center mb-1">
                            <label className="text-sm text-gray">Footer Note</label>
                            <button
                                onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                                className="text-gray-500 hover:text-primary transition-colors"
                                title="Add Emoji"
                            >
                                <Smile size={18} />
                            </button>
                        </div>

                        {showEmojiPicker && (
                            <div className="absolute bottom-full right-0 z-10 mb-2 shadow-xl">
                                <div
                                    className="fixed inset-0 z-0"
                                    onClick={() => setShowEmojiPicker(false)}
                                />
                                <div className="relative z-10">
                                    <EmojiPicker
                                        onEmojiClick={onEmojiClick}
                                        width={300}
                                        height={400}
                                    />
                                </div>
                            </div>
                        )}

                        <textarea
                            name="notes"
                            value={formData.notes}
                            onChange={handleInputChange}
                            placeholder="e.g. Thank you for your business! 😊"
                            rows="2"
                        />
                    </div>
                </div>

                {/* Signature Pad */}
                <div className="mt-4 border-t pt-4">
                    <label className="text-sm font-bold mb-2 block">Digital Signature</label>
                    <div className="border border-gray-300 rounded-md overflow-hidden bg-white">
                        <SignatureCanvas
                            penColor="black"
                            canvasProps={{ width: 300, height: 150, className: 'sigCanvas' }}
                            ref={sigPad}
                            onEnd={saveSignature}
                        />
                    </div>
                    <button
                        onClick={clearSignature}
                        className="text-xs text-red-500 mt-1 hover:underline"
                    >
                        Clear Signature
                    </button>
                </div>
            </div>
        </div>
    );
};
