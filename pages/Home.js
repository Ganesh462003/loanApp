import React, { useState } from 'react';
import LoanCalculator from '../components/LoanCalculator';
import LoanApplicationForm from '../components/LoanApplicationForm';
import ImageCarousel from '../components/ImageCarousel';

const Home = () => {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center gap-8 py-12">
        <div className="md:w-1/2">
          <h1 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">
            Get Instant Personal Loans up to ₹5 Lakhs
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Lowest interest rates, flexible tenure, and quick approval. Fulfill your dreams with RupeeLoan.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => setShowForm(true)}
              className="bg-blue-900 text-white px-6 py-3 rounded-full font-bold hover:bg-blue-800 transition"
            >
              Apply Now
            </button>
            <button className="border-2 border-blue-900 text-blue-900 px-6 py-3 rounded-full font-bold hover:bg-blue-50 transition">
              Learn More
            </button>
          </div>
        </div>
        <div className="md:w-1/2">
          <img 
            src="http://static.photos/finance/640x360/5" 
            alt="Happy customer" 
            className="rounded-xl shadow-lg w-full"
          />
        </div>
      </section>

      {/* Image Carousel */}
      <ImageCarousel />

      {/* Loan Calculator */}
      <LoanCalculator />

      {/* Loan Products */}
      <section className="py-12">
        <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">Our Loan Products</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
            <img 
              src="http://static.photos/finance/320x240/6" 
              alt="Personal Loan" 
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-bold text-blue-900 mb-2">Personal Loan</h3>
              <p className="text-gray-600 mb-4">
                Get funds for your personal needs with minimal documentation and quick approval.
              </p>
              <a href="/personal-loans" className="text-blue-900 font-semibold hover:text-yellow-500 transition">
                Learn More →
              </a>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
            <img 
              src="http://static.photos/finance/320x240/7" 
              alt="Home Loan" 
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-bold text-blue-900 mb-2">Home Loan</h3>
              <p className="text-gray-600 mb-4">
                Buy your dream home with our competitive home loan interest rates.
              </p>
              <a href="/home-loans" className="text-blue-900 font-semibold hover:text-yellow-500 transition">
                Learn More →
              </a>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
            <img 
              src="http://static.photos/finance/320x240/8" 
              alt="Business Loan" 
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-bold text-blue-900 mb-2">Business Loan</h3>
              <p className="text-gray-600 mb-4">
                Grow your business with our flexible business loan solutions.
              </p>
              <a href="/business-loans" className="text-blue-900 font-semibold hover:text-yellow-500 transition">
                Learn More →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-12 bg-blue-900 text-white rounded-xl">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">What Our Customers Say</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-blue-800 p-6 rounded-lg">
              <div className="text-yellow-400 mb-4">★★★★★</div>
              <p className="italic mb-6">
                "Got my personal loan approved within 24 hours. The process was completely digital and hassle-free."
              </p>
              <div className="flex items-center">
                <img 
                  src="http://static.photos/people/100x100/1" 
                  alt="Customer" 
                  className="w-12 h-12 rounded-full mr-4"
                />
                <div>
                  <h4 className="font-bold">Rahul Sharma</h4>
                  <p className="text-sm text-blue-200">Mumbai</p>
                </div>
              </div>
            </div>
            
            <div className="bg-blue-800 p-6 rounded-lg">
              <div className="text-yellow-400 mb-4">★★★★★</div>
              <p className="italic mb-6">
                "The interest rates are very competitive. I saved a lot on my home loan compared to other banks."
              </p>
              <div className="flex items-center">
                <img 
                  src="http://static.photos/people/100x100/2" 
                  alt="Customer" 
                  className="w-12 h-12 rounded-full mr-4"
                />
                <div>
                  <h4 className="font-bold">Priya Patel</h4>
                  <p className="text-sm text-blue-200">Delhi</p>
                </div>
              </div>
            </div>
            
            <div className="bg-blue-800 p-6 rounded-lg">
              <div className="text-yellow-400 mb-4">★★★★☆</div>
              <p className="italic mb-6">
                "Quick processing and excellent customer service. Would recommend RupeeLoan to anyone."
              </p>
              <div className="flex items-center">
                <img 
                  src="http://static.photos/people/100x100/3" 
                  alt="Customer" 
                  className="w-12 h-12 rounded-full mr-4"
                />
                <div>
                  <h4 className="font-bold">Vikram Singh</h4>
                  <p className="text-sm text-blue-200">Bangalore</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 text-center">
        <h2 className="text-3xl font-bold text-blue-900 mb-4">Ready to Get Started?</h2>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Apply online in minutes and get instant approval. No hidden charges, no paperwork.
        </p>
        <button
          onClick={() => setShowForm(true)}
          className="bg-yellow-400 text-blue-900 px-8 py-3 rounded-full font-bold hover:bg-yellow-300 transition"
        >
          Apply Now
        </button>
      </section>

      {showForm && <LoanApplicationForm onClose={() => setShowForm(false)} />}
    </div>
  );
};

export default Home;