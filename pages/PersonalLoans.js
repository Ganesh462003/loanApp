import React, { useState } from 'react';
import LoanCalculator from '../components/LoanCalculator';
import LoanApplicationForm from '../components/LoanApplicationForm';
import ImageCarousel from '../components/ImageCarousel';

const PersonalLoans = () => {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="py-12">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="md:w-1/2">
            <h1 className="text-4xl font-bold text-blue-900 mb-4">Personal Loans</h1>
            <p className="text-lg text-gray-600 mb-6">
              Get funds for your personal needs with minimal documentation and quick approval. 
              Whether it's for medical emergencies, weddings, travel, or debt consolidation, 
              we've got you covered.
            </p>
            <div className="space-y-4 mb-8">
              <div className="flex items-center">
                <div className="bg-yellow-400 rounded-full p-2 mr-4">
                  <svg className="w-5 h-5 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <span>Loan amounts from ₹50,000 to ₹5,00,000</span>
              </div>
              <div className="flex items-center">
                <div className="bg-yellow-400 rounded-full p-2 mr-4">
                  <svg className="w-5 h-5 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <span>Interest rates starting at 10.5% p.a.</span>
              </div>
              <div className="flex items-center">
                <div className="bg-yellow-400 rounded-full p-2 mr-4">
                  <svg className="w-5 h-5 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <span>Tenure from 6 months to 5 years</span>
              </div>
              <div className="flex items-center">
                <div className="bg-yellow-400 rounded-full p-2 mr-4">
                  <svg className="w-5 h-5 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <span>Instant online approval</span>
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
              src="http://static.photos/finance/640x360/6" 
              alt="Personal Loan" 
              className="rounded-xl shadow-lg w-full"
            />
          </div>
        </div>
      </section>

      <ImageCarousel type="personal" />

      <LoanCalculator />

      <section className="py-12">
        <h2 className="text-3xl font-bold text-center text-blue-900 mb-8">Personal Loan Features</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-xl shadow-md text-center">
            <div className="bg-blue-100 w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2 text-blue-900">Quick Disbursal</h3>
            <p className="text-gray-600">
              Get funds transferred to your account within 24 hours of approval.
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-md text-center">
            <div className="bg-blue-100 w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2 text-blue-900">No Collateral</h3>
            <p className="text-gray-600">
              Unsecured loans with no need for property or asset as collateral.
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-md text-center">
            <div className="bg-blue-100 w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2 text-blue-900">Flexible Repayment</h3>
            <p className="text-gray-600">
              Choose repayment tenure from 6 months to 5 years as per your convenience.
            </p>
          </div>
        </div>
      </section>

      {showForm && <LoanApplicationForm onClose={() => setShowForm(false)} />}
    </div>
  );
};

export default PersonalLoans;