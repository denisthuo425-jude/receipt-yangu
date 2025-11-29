import { useState, useEffect } from 'react';
import { parseMpesaMessage } from '../utils/mpesaParser';

const STORAGE_KEY_LOGO = 'receipt_generator_logo';
const STORAGE_KEY_PREMIUM = 'receipt_generator_premium';

export const useReceipt = () => {
  const [formData, setFormData] = useState({
    businessName: '',
    mpesaCode: '',
    date: new Date().toISOString().split('T')[0],
    currency: 'KES',
    customerName: '',
    tax: 0,
    discount: 0,
    notes: '',
    themeColor: '#2563eb', // Default primary color
    template: 'classic' // classic, modern, minimal, chic, industrial
  });

  const [items, setItems] = useState([
    { id: 1, name: '', amount: '' }
  ]);

  const [logo, setLogo] = useState(null);
  const [signature, setSignature] = useState(null);
  const [isPremium, setIsPremium] = useState(false);

  // Load logo from local storage on mount
  useEffect(() => {
    const savedLogo = localStorage.getItem(STORAGE_KEY_LOGO);
    if (savedLogo) {
      setLogo(savedLogo);
    }

    const savedPremium = localStorage.getItem(STORAGE_KEY_PREMIUM);
    if (savedPremium === 'true') {
      setIsPremium(true);
    }
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleItemChange = (id, field, value) => {
    setItems(prev => prev.map(item =>
      item.id === id ? { ...item, [field]: value } : item
    ));
  };

  const addItem = () => {
    setItems(prev => [...prev, { id: Date.now(), name: '', amount: '' }]);
  };

  const removeItem = (id) => {
    if (items.length === 1) return;
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result;
        setLogo(base64String);
        localStorage.setItem(STORAGE_KEY_LOGO, base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeLogo = () => {
    setLogo(null);
    localStorage.removeItem(STORAGE_KEY_LOGO);
  };

  const handleMpesaPaste = (text) => {
    const parsed = parseMpesaMessage(text);
    if (parsed) {
      setFormData(prev => ({
        ...prev,
        mpesaCode: parsed.mpesaCode,
        date: parsed.date,
        customerName: parsed.customerName
      }));

      // If amount is found, update the first item or add a new one
      if (parsed.amount) {
        setItems([{ id: Date.now(), name: 'M-Pesa Payment', amount: parsed.amount }]);
      }
    }
  };

  const togglePremium = () => {
    // For debugging/dev purposes, we might still want to toggle
    // But for the main flow, we'll use upgradeToPremium
    const newState = !isPremium;
    setIsPremium(newState);
    if (newState) {
      localStorage.setItem(STORAGE_KEY_PREMIUM, 'true');
    } else {
      localStorage.removeItem(STORAGE_KEY_PREMIUM);
    }
  };

  const upgradeToPremium = () => {
    setIsPremium(true);
    localStorage.setItem(STORAGE_KEY_PREMIUM, 'true');
  };

  const calculateTotal = () => {
    const subtotal = items.reduce((sum, item) => sum + (parseFloat(item.amount) || 0), 0);
    const discountAmount = parseFloat(formData.discount) || 0;
    const taxPercent = parseFloat(formData.tax) || 0;

    const taxableAmount = Math.max(0, subtotal - discountAmount);
    const taxAmount = taxableAmount * (taxPercent / 100);

    return {
      subtotal,
      discount: discountAmount,
      tax: taxAmount,
      total: taxableAmount + taxAmount
    };
  };

  return {
    formData,
    items,
    logo,
    handleInputChange,
    handleItemChange,
    addItem,
    removeItem,
    handleLogoUpload,
    removeLogo,
    calculateTotal,
    signature,
    setSignature,
    isPremium,
    togglePremium,
    upgradeToPremium,
    handleMpesaPaste
  };
};
