import React from 'react';

interface PaymentButtonProps {
    amount: number;
    productDescription?: string;
    onSuccess?: (response: any) => void;
    customText?: string;
    customStyle?: React.CSSProperties;
}

const PaymentButton: React.FC<PaymentButtonProps> = ({ customText, customStyle }) => {
    const handlePayment = () => {
        window.open("https://rzp.io/rzp/EaxaRkT", "_blank");
    };

    return (
        <button
            onClick={handlePayment}
            style={customStyle ? { ...customStyle, cursor: 'pointer' } : {
                background: 'linear-gradient(to right, #6366f1, #a855f7)',
                border: 'none',
                borderRadius: '12px',
                color: 'white',
                padding: '12px 24px',
                fontWeight: '800',
                cursor: 'pointer',
                boxShadow: '0 10px 15px -3px rgba(99, 102, 241, 0.3)',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                fontSize: '0.875rem'
            }}
        >
            {customText || 'Upgrade to Pro'}
        </button>
    );
};

export default PaymentButton;
