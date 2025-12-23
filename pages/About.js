import React from 'react';

const About = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <section className="py-12">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="md:w-1/2">
            <h1 className="text-4xl font-bold text-blue-900 mb-4">About RupeeLoan</h1>
            <p className="text-lg text-gray-600 mb-6">
              RupeeLoan is a leading digital lending platform in India, committed to making 
              loans accessible, affordable, and quick for every Indian.
            </p>
            <p className="text-gray-600 mb-6">
              Founded in 2015, we've helped over 1 million customers fulfill their dreams 
              through our simple and transparent loan products. Our mission is to democratize 
              access to credit through technology.
            </p>
            <div className="bg-blue-100 p-6 rounded-lg mb-6">
              <h3 className="text-xl font-semibold text-blue-900 mb-2">Our Vision</h3>
              <p className="text-gray-600">
                To be the most trusted financial partner for Indians by providing innovative 
                and customer-centric loan solutions.
              </p>
            </div>
          </div>
          <div className="md:w-1/2">
            <img 
              src="http://static.photos/finance/640x360/9" 
              alt="About RupeeLoan" 
              className="rounded-xl shadow-lg w-full"
            />
          </div>
        </div>
      </section>

      <section className="py-12 bg-blue-50 rounded-xl">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">Our Values</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-md text-center">
              <div className="bg-blue-100 w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-blue-900">Trust</h3>
              <p className="text-gray-600">
                We build relationships based on transparency and integrity.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md text-center">
              <div className="bg-blue-100 w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-blue-900">Innovation</h3>
              <p className="text-gray-600">
                We constantly innovate to simplify the loan process for our customers.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-md text-center">
              <div className="bg-blue-100 w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2 text-blue-900">Customer First</h3>
              <p className="text-gray-600">
                Our customers are at the heart of everything we do.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12">
        <h2 className="text-3xl font-bold text-center text-blue-900 mb-8">Our Team</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-xl shadow-md text-center">
            <img 
              src="http://static.photos/people/200x200/1" 
              alt="Team Member" 
              className="w-32 h-32 mx-auto rounded-full mb-4 object-cover"
            />
            <h3 className="text-xl font-semibold mb-1 text-blue-900">Rajesh Kumar</h3>
            <p className="text-gray-500 mb-4">Founder & CEO</p>
            <p className="text-gray-600">
              15+ years in banking and financial services. Passionate about financial inclusion.
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-md text-center">
            <img 
              src="http://static.photos/people/200x200/2" 
              alt="Team Member" 
              className="w-32 h-32 mx-auto rounded-full mb-4 object-cover"
            />
            <h3 className="text-xl font-semibold mb-1 text-blue-900">Priya Sharma</h3>
            <p className="text-gray-500 mb-4">Chief Technology Officer</p>
            <p className="text-gray-600">
              Tech expert with experience in building scalable financial platforms.
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-md text-center">
            <img 
              src="http://static.photos/people/200x200/3" 
              alt="Team Member" 
              className="w-32 h-32 mx-auto rounded-full mb-4 object-cover"
            />
            <h3 className="text-xl font-semibold mb-1 text-blue-900">Amit Patel</h3>
            <p className="text-gray-500 mb-4">Head of Risk</p>
            <p className="text-gray-600">
              Risk management specialist ensuring safe and responsible lending.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;