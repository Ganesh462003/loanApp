import React, { useState } from 'react';

const LoanCalculator = () => {
  const [loanAmount, setLoanAmount] = useState(100000);
  const [loanTerm, setLoanTerm] = useState(12);
  const [interestRate, setInterestRate] = useState(10.5);
  
  const calculateEMI = () => {
    const monthlyRate = interestRate / 12 / 100;
    const emi = loanAmount * monthlyRate * Math.pow(1 + monthlyRate, loanTerm) / (Math.pow(1 + monthlyRate, loanTerm) - 1);
    return emi.toFixed(0);
  };
  
  const totalPayment = (calculateEMI() * loanTerm).toFixed(0);
  const totalInterest = (totalPayment - loanAmount).toFixed(0);
  
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 my-8">
      <h2 className="text-2xl font-bold text-center mb-6 text-blue-900">Loan Calculator</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div>
            <label className="block text-gray-700 mb-2">Loan Amount (₹)</label>
            <input 
              type="range" 
              min="10000" 
              max="5000000" 
              step="10000" 
              value={loanAmount}
              onChange={(e) => setLoanAmount(parseInt(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="text-xl font-semibold text-blue-900 mt-2">
              {formatCurrency(loanAmount)}
            </div>
          </div>
          
          <div>
            <label className="block text-gray-700 mb-2">Loan Term (months)</label>
            <input 
              type="range" 
              min="6" 
              max="60" 
              step="1" 
              value={loanTerm}
              onChange={(e) => setLoanTerm(parseInt(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="text-xl font-semibold text-blue-900 mt-2">
              {loanTerm} months
            </div>
          </div>
          
          <div>
            <label className="block text-gray-700 mb-2">Interest Rate (%)</label>
            <input 
              type="range" 
              min="5" 
              max="20" 
              step="0.1" 
              value={interestRate}
              onChange={(e) => setInterestRate(parseFloat(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="text-xl font-semibold text-blue-900 mt-2">
              {interestRate}%
            </div>
          </div>
        </div>
        
        <div className="bg-blue-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4 text-blue-900">Loan Summary</h3>
          
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Monthly EMI:</span>
              <span className="text-xl font-bold text-blue-900">{formatCurrency(calculateEMI())}</span>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Total Interest:</span>
              <span className="text-xl font-bold text-blue-900">{formatCurrency(totalInterest)}</span>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Total Payment:</span>
              <span className="text-xl font-bold text-blue-900">{formatCurrency(totalPayment)}</span>
            </div>
            
            <div className="pt-4">
              <button className="w-full bg-yellow-400 text-blue-900 py-3 rounded-lg font-bold hover:bg-yellow-300 transition">
                Apply for Loan
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoanCalculator;