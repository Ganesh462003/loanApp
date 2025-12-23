import React, { useState } from 'react';
import LoanCalculator from '../components/LoanCalculator';
import LoanApplicationForm from '../components/LoanApplicationForm';
import ImageCarousel from '../components/ImageCarousel';

const HomeLoans = () => {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="py-12">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="md:w-1/2">
            <h1 className="text-4xl font-bold text-blue-900 mb-4">Home Loans</h1>
            <p className="text-lg text-gray-600 mb-6">
              Buy your dream home with our competitive home loan interest rates. 
              We offer flexible repayment options and quick processing to make your 
              home buying experience smooth and hassle-free.
            </p>
            <div className="space-y-4 mb-8">
              <div className="flex items-center">
                <div className="bg-yellow-400 rounded-full p-2 mr-4">
                  <svg className="w-5 h-5 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <span>Loan amounts up to ₹5 Crores</span>
              </div>
              <div className="flex items-center">
                <div className="bg-yellow-400 rounded-full p-2 mr-4">
                  <svg className="w-5 h-5 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <span>Interest rates starting at 8.4% p.a.</span>
              </div>
              <div className="flex items-center">
                <div className="bg-yellow-400 rounded-full p-2 mr-4">
                  <svg className="w-5 h-5 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <span>Tenure up to 30 years</span>
              </div>
              <div className="flex items-center">
                <div className="bg-yellow-400 rounded-full p-2 mr-4">
                  <svg className="w-5 h-5 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <span>Up to 90% of property value</span>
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
              src="http://static.photos/finance/640x360/7" 
              alt="Home Loan" 
              className="rounded-xl shadow-lg w-full"
            />
          </div>
        </div>
      </section>

      <ImageCarousel type="home" />

      <LoanCalculator />

      <section className="py-12">
        <h2 className="text-3xl font-bold text-center text-blue-900 mb-8">Home Loan Features</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-xl shadow-md text-center">
            <div className="bg-blue-100 w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"></path>
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2 text-blue-900">Low Processing Fee</h3>
            <p className="text-gray-600">
              Minimal processing charges starting at 0.5% of loan amount.
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-md text-center">
            <div className="bg-blue-100 w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2 text-blue-900">Pre-Approval</h3>
            <p className="text-gray-600">
              Get pre-approved before property selection to strengthen your buying position.
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-md text-center">
            <div className="bg-blue-100 w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
            </div>
            <h3 className="text-xl font-semibold mb-2 text-blue-900">Balance Transfer</h3>
            <p className="text-gray-600">
              Transfer your existing home loan to us and enjoy lower interest rates.
            </p>
          </div>
        </div>
      </section>

      {showForm && <LoanApplicationForm onClose={() => setShowForm(false)} />}
    </div>
  );
};

export default HomeLoans;