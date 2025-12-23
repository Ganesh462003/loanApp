import React, { useState } from 'react';
import LoanCalculator from '../components/LoanCalculator';
import LoanApplicationForm from '../components/LoanApplicationForm';
import ImageCarousel from '../components/ImageCarousel';

const BusinessLoans = () => {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="py-12">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="md:w-1/2">
            <h1 className="text-4xl font-bold text-blue-900 mb-4">Business Loans</h1>
            <p className="text-lg text-gray-600 mb-6">
              Fuel your business growth with our flexible financing solutions. 
              Whether you need working capital, equipment financing, or expansion funds, 
              we have the right loan product for your business needs.
            </p>
            <div className="space-y-4 mb-8">
              <div className="flex items-center">
                <div className="bg-yellow-400 rounded-full p-2 mr-4">
                  <svg className="w-5 h-5 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <span>Loan amounts from ₹5 Lakhs to ₹2 Crores</span>
              </div>
              <div className="flex items-center">
                <div className="bg-yellow-400 rounded-full p-2 mr-4">
                  <svg className="w-5 h-5 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <span>Interest rates starting at 12% p.a.</span>
              </div>
              <div className="flex items-center">
                <div className="bg-yellow-400 rounded-full p-2 mr-4">
                  <svg className="w-5 h-5 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <span>Tenure from 1 year to 5 years</span>
              </div>
              <div className="flex items-center">
                <div className="bg-yellow-400 rounded-full p-2 mr-4">
                  <svg className="w-5 h-5 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <span>Collateral and non-collateral options</span>
              </div>
            </div>
            <button
              onClick={() => setShowForm(true)}
              className="bg-yellow-400 text-blue-900 px-6 py-3 rounded-full font-bold hover:bg-yellow-300 transition"
            >
              Apply Now
            </button>
          </div>
          <div className="md:w-1/2">
            <img 
              src="http://static.photos/finance/640x360/8" 
              alt="Business Loan" 
              className="rounded-xl shadow-lg w-full"
            />
          </div>
        </div>
      </section>

      <ImageCarousel type="business" />

      <LoanCalculator />

      <section className="py-12">
        <h2 className="text-3xl font-bold text-center text-blue-900 mb-8">Business Loan Features</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-xl shadow-md text-center">
            <div className="bg-blue-100 w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2 text-blue-900">Working Capital</h3>
            <p className="text-gray-600">
              Meet your daily operational expenses and manage cash flow efficiently.
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-md text-center">
            <div className="bg-blue-100 w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2 text-blue-900">Equipment Finance</h3>
            <p className="text-gray-600">
              Purchase new machinery or upgrade existing equipment with our financing.
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-md text-center">
            <div className="bg-blue-100 w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path>
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2 text-blue-900">Business Expansion</h3>
            <p className="text-gray-600">
              Funds for expansion, new branches, or entering new markets.
            </p>
          </div>
        </div>
      </section>

      {showForm && <LoanApplicationForm onClose={() => setShowForm(false)} />}
    </div>
  );
};

export default BusinessLoans;