export interface PaymentMethod {
  id: string
  type: 'card' | 'mobile' | 'bank' | 'cod'
  name: string
  description: string
  icon: string
  available: boolean
}

export const PAYMENT_METHODS: PaymentMethod[] = [
  {
    id: 'card',
    type: 'card',
    name: 'Credit/Debit Card',
    description: 'Visa, Mastercard, American Express (via local gateway)',
    icon: '💳',
    available: true
  },
  {
    id: 'telebirr',
    type: 'mobile',
    name: 'TeleBirr',
    description: 'Ethiopia\'s leading mobile payment (Ethio Telecom)',
    icon: '📱',
    available: true
  },
  {
    id: 'cbebirr',
    type: 'mobile',
    name: 'CBE Birr',
    description: 'Commercial Bank of Ethiopia mobile payment',
    icon: '🏦',
    available: true
  },
  {
    id: 'amole',
    type: 'mobile',
    name: 'Amole',
    description: 'Dashen Bank mobile payment',
    icon: '📲',
    available: true
  },
  {
    id: 'bank',
    type: 'bank',
    name: 'Bank Transfer',
    description: 'Direct bank transfer to our account (details provided after order)',
    icon: '🏛️',
    available: true
  },
  {
    id: 'cod',
    type: 'cod',
    name: 'Cash on Delivery',
    description: 'Pay when you receive your order (available for select areas)',
    icon: '💵',
    available: true
  }
]

export const processPayment = async (
  method: string,
  amount: number,
  orderData: any
): Promise<{ success: boolean; transactionId?: string; error?: string }> => {
  // Simulate payment processing delay
  await new Promise(resolve => setTimeout(resolve, 1500))
  
  // Simulate success/failure (e.g., 90% success rate for non-COD, 100% for COD)
  let success = true;
  let errorMessage = '';

  if (method === 'cod') {
    success = true; // COD is always "successful" in terms of immediate processing
  } else {
    success = Math.random() > 0.1; // 90% success rate for other methods
    if (!success) {
      errorMessage = 'Payment gateway declined the transaction. Please try a different method.';
    }
  }
  
  if (success) {
    return {
      success: true,
      transactionId: `TXN-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    }
  } else {
    return {
      success: false,
      error: errorMessage
    }
  }
}
