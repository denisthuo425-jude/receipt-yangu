import React, { forwardRef } from 'react';

export const ReceiptPreview = forwardRef(({ formData, items, logo, calculateTotal, signature, isPremium }, ref) => {
    const { subtotal, discount, tax, total } = calculateTotal();
    const { themeColor, template } = formData;

    // Template Styles
    const getStyles = () => {
        const base = {
            background: 'white',
            width: '100%',
            maxWidth: '380px',
            padding: '2rem',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
            fontSize: '14px',
            color: '#333',
            fontFamily: "'Inter', sans-serif", // Default Corporate
            position: 'relative',
            overflow: 'hidden'
        };

        if (template === 'modern') {
            return {
                ...base,
                borderTop: `8px solid ${themeColor}`,
            };
        }

        if (template === 'industrial') {
            return {
                ...base,
                fontFamily: "'Courier New', Courier, monospace",
                border: '4px solid #000',
                boxShadow: 'none',
            };
        }

        if (template === 'chic') {
            return {
                ...base,
                fontFamily: "'Playfair Display', serif",
                textAlign: 'center',
                background: '#fffaf0', // Cream background
            };
        }

        // Classic / Corporate
        return base;
    };

    const styles = getStyles();

    return (
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
            <div className="receipt-preview-container" style={{ background: '#eee', padding: '2rem', display: 'flex', justifyContent: 'center' }}>

                <div ref={ref} className={`receipt-paper template-${template}`} style={styles}>

                    {/* Watermark (Free Version Only) */}
                    {!isPremium && (
                        <div style={{
                            position: 'absolute',
                            bottom: '5px',
                            right: '5px',
                            fontSize: '8px',
                            color: '#ccc',
                            pointerEvents: 'none'
                        }}>
                            Generated for free by Receipt Yangu
                        </div>
                    )}

                    {/* Header */}
                    <div style={{ textAlign: template === 'chic' ? 'center' : 'left', marginBottom: '1.5rem' }}>
                        {logo && (
                            <img
                                src={logo}
                                alt="Logo"
                                style={{
                                    height: '60px',
                                    marginBottom: '1rem',
                                    objectFit: 'contain',
                                    display: 'block',
                                    margin: template === 'chic' ? '0 auto 1rem' : '0 0 1rem 0'
                                }}
                            />
                        )}
                        <h2 style={{
                            fontSize: template === 'chic' ? '2rem' : '1.5rem',
                            fontWeight: 'bold',
                            marginBottom: '0.25rem',
                            color: template === 'modern' ? themeColor : '#333',
                            textTransform: template === 'industrial' ? 'uppercase' : 'none',
                            letterSpacing: template === 'chic' ? '1px' : 'normal'
                        }}>
                            {formData.businessName || 'Business Name'}
                        </h2>
                        <p style={{ fontSize: '0.875rem', color: '#666' }}>Receipt</p>
                    </div>

                    {/* Meta Data */}
                    <div style={{
                        borderBottom: template === 'chic' ? `1px solid ${themeColor}` : '1px dashed #ccc',
                        paddingBottom: '1rem',
                        marginBottom: '1rem'
                    }}>
                        <div className="flex justify-between">
                            <span style={{ color: '#666' }}>Date:</span>
                            <span style={{ fontWeight: '500' }}>{formData.date}</span>
                        </div>
                        {formData.customerName && (
                            <div className="flex justify-between mt-1">
                                <span style={{ color: '#666' }}>To:</span>
                                <span style={{ fontWeight: '500' }}>{formData.customerName}</span>
                            </div>
                        )}
                        {formData.mpesaCode && (
                            <div className="flex justify-between mt-1">
                                <span style={{ color: '#666' }}>Ref:</span>
                                <span style={{ fontWeight: 'bold' }}>{formData.mpesaCode}</span>
                            </div>
                        )}
                    </div>

                    {/* Items */}
                    <div style={{ minHeight: '100px' }}>
                        <div className="flex justify-between mb-2" style={{
                            fontWeight: 'bold',
                            borderBottom: `1px solid ${template === 'modern' ? themeColor : '#eee'}`,
                            paddingBottom: '4px',
                            color: template === 'modern' ? themeColor : '#333'
                        }}>
                            <span>Item</span>
                            <span>Amt</span>
                        </div>

                        {items.map((item, index) => (
                            <div key={item.id} className="flex justify-between mb-2" style={{
                                background: template === 'modern' && index % 2 === 0 ? '#f8f9fa' : 'transparent',
                                padding: template === 'modern' ? '4px' : '0'
                            }}>
                                <span>{item.name || 'Item'}</span>
                                <span>{item.amount ? parseFloat(item.amount).toLocaleString() : '0'}</span>
                            </div>
                        ))}
                    </div>

                    {/* Totals */}
                    <div style={{
                        borderTop: template === 'chic' ? `1px solid ${themeColor}` : '2px solid #333',
                        marginTop: '1rem',
                        paddingTop: '0.5rem'
                    }}>

                        {/* Subtotal (only if tax/discount exists) */}
                        {(formData.tax > 0 || formData.discount > 0) && (
                            <>
                                <div className="flex justify-between mb-1" style={{ fontSize: '0.9rem', color: '#666' }}>
                                    <span>Subtotal</span>
                                    <span>{subtotal.toLocaleString()}</span>
                                </div>

                                {formData.discount > 0 && (
                                    <div className="flex justify-between mb-1" style={{ fontSize: '0.9rem', color: '#ef4444' }}>
                                        <span>Discount</span>
                                        <span>-{discount.toLocaleString()}</span>
                                    </div>
                                )}

                                {formData.tax > 0 && (
                                    <div className="flex justify-between mb-1" style={{ fontSize: '0.9rem', color: '#666' }}>
                                        <span>Tax ({formData.tax}%)</span>
                                        <span>{tax.toLocaleString()}</span>
                                    </div>
                                )}

                                <div style={{ borderTop: '1px solid #eee', margin: '0.5rem 0' }}></div>
                            </>
                        )}

                        <div className="flex justify-between" style={{
                            fontSize: '1.25rem',
                            fontWeight: 'bold',
                            color: template === 'modern' ? themeColor : '#333'
                        }}>
                            <span>TOTAL</span>
                            <span>{formData.currency} {total.toLocaleString()}</span>
                        </div>
                    </div>

                    {/* Footer Note */}
                    <div style={{ textAlign: 'center', marginTop: '2rem', fontSize: '0.75rem', color: '#888' }}>
                        <p style={{ whiteSpace: 'pre-wrap' }}>{formData.notes || 'Thank you for your business!'}</p>
                    </div>

                    {/* Signature */}
                    {signature && (
                        <div style={{ marginTop: '2rem', textAlign: template === 'chic' ? 'center' : 'left' }}>
                            <img src={signature} alt="Signature" style={{ height: '40px' }} />
                            <div style={{ borderTop: '1px solid #ccc', width: '150px', marginTop: '5px', margin: template === 'chic' ? '5px auto 0' : '5px 0 0' }}></div>
                            <p style={{ fontSize: '0.7rem', color: '#999' }}>Authorized Signature</p>
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
});

ReceiptPreview.displayName = 'ReceiptPreview';
