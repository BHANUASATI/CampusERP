export interface PaymentDetails {
  id: string
  amount: number
  description: string
  status: "pending" | "completed" | "failed"
  method: "card" | "upi" | "netbanking"
  timestamp: Date
  transactionId?: string
}

export const processPayment = async (amount: number, method: string, paymentData: any): Promise<PaymentDetails> => {
  // Simulate payment processing
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Simulate 95% success rate
      if (Math.random() > 0.05) {
        resolve({
          id: `PAY_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          amount,
          description: "Student Management System Payment",
          status: "completed",
          method: method as "card" | "upi" | "netbanking",
          timestamp: new Date(),
          transactionId: `TXN_${Date.now()}`,
        })
      } else {
        reject(new Error("Payment failed"))
      }
    }, 2000)
  })
}

export const getPaymentHistory = (): PaymentDetails[] => {
  // Mock payment history
  return [
    {
      id: "PAY_001",
      amount: 5000,
      description: "Semester Fee",
      status: "completed",
      method: "card",
      timestamp: new Date("2024-01-15"),
      transactionId: "TXN_001",
    },
    {
      id: "PAY_002",
      amount: 1500,
      description: "Library Fine",
      status: "completed",
      method: "upi",
      timestamp: new Date("2024-02-10"),
      transactionId: "TXN_002",
    },
    {
      id: "PAY_003",
      amount: 2000,
      description: "Lab Fee",
      status: "pending",
      method: "netbanking",
      timestamp: new Date("2024-03-05"),
    },
  ]
}
