import { useRef, useState } from 'react';
import { Download, Share2 } from 'lucide-react';
import { useReceipt } from './hooks/useReceipt';
import { ReceiptForm } from './components/ReceiptForm';
import { ReceiptPreview } from './components/ReceiptPreview';
import { PaymentModal } from './components/PaymentModal';
import { generatePDF } from './utils/pdfGenerator';

function App() {
  const {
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
    upgradeToPremium,
    handleMpesaPaste
  } = useReceipt();

  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const receiptRef = useRef(null);

  const handleDownload = () => {
    generatePDF(receiptRef.current, `receipt-${formData.date}.pdf`);
  };

  const handleShare = async () => {
    const total = calculateTotal().total;
    const text = `Hi ${formData.customerName || 'there'}, here is your receipt for ${formData.currency} ${total.toLocaleString()} from ${formData.businessName}. Thanks for shopping with us!`;

    // Web Share API (Mobile Native)
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Receipt from ${formData.businessName}`,
          text: text,
          url: window.location.href,
        });
      } catch (error) {
        console.log('Error sharing:', error);
      }
    } else {
      // Fallback to WhatsApp Web
      const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(text)}`;
      window.open(whatsappUrl, '_blank');
    }
  };

  const handleUnlockClick = () => {
    if (!isPremium) {
      setShowPaymentModal(true);
    }
  };

  const handlePaymentVerify = () => {
    upgradeToPremium();
    setShowPaymentModal(false);
    alert('Premium Unlocked! Enjoy exclusive features.');
  };

  return (
    <div className="app-container">
      {showPaymentModal && (
        <PaymentModal
          onClose={() => setShowPaymentModal(false)}
          onVerify={handlePaymentVerify}
        />
      )}

      <div className="flex flex-col gap-4">
        <h1>Receipt Generator</h1>

        <ReceiptForm
          formData={formData}
          items={items}
          logo={logo}
          handleInputChange={handleInputChange}
          handleItemChange={handleItemChange}
          addItem={addItem}
          removeItem={removeItem}
          handleLogoUpload={handleLogoUpload}
          removeLogo={removeLogo}
          handleMpesaPaste={handleMpesaPaste}
          setSignature={setSignature}
          isPremium={isPremium}
          togglePremium={handleUnlockClick}
        />
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-center no-print">
          <h2>Preview</h2>
          <div className="flex gap-2">
            <button
              onClick={handleShare}
              className="btn btn-secondary"
              title="Share Receipt"
            >
              <Share2 size={18} /> Share
            </button>
            <button
              onClick={handleDownload}
              className="btn btn-primary"
            >
              <Download size={18} /> Download PDF
            </button>
          </div>
        </div>

        <ReceiptPreview
          ref={receiptRef}
          formData={formData}
          items={items}
          logo={logo}
          calculateTotal={calculateTotal}
          signature={signature}
          isPremium={isPremium}
        />
      </div>
    </div>
  );
}

export default App;
