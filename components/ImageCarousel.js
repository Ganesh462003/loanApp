import React, { useState, useEffect } from 'react';

const ImageCarousel = ({ type = 'all' }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const allSlides = {
    home: [
      {
        id: 1,
        title: 'Find Your Dream Home',
        description: 'Beautiful residential properties for your family',
        image: 'http://static.photos/architecture/640x360/1',
        color: 'from-blue-600 to-blue-800'
      },
      {
        id: 2,
        title: 'Modern Home Design',
        description: 'Contemporary homes with all modern amenities',
        image: 'http://static.photos/architecture/640x360/2',
        color: 'from-blue-600 to-blue-800'
      },
      {
        id: 3,
        title: 'Home Sweet Home',
        description: 'Comfortable living spaces for your family',
        image: 'http://static.photos/architecture/640x360/3',
        color: 'from-blue-600 to-blue-800'
      }
    ],
    personal: [
      {
        id: 1,
        title: 'Medical Emergencies',
        description: 'Quick funds when you need it most',
        image: 'http://static.photos/health/640x360/1',
        color: 'from-purple-600 to-purple-800'
      },
      {
        id: 2,
        title: 'Wedding Celebrations',
        description: 'Make your special day memorable',
        image: 'http://static.photos/people/640x360/1',
        color: 'from-purple-600 to-purple-800'
      },
      {
        id: 3,
        title: 'Dream Vacation',
        description: 'Travel the world with easy financing',
        image: 'http://static.photos/nature/640x360/1',
        color: 'from-purple-600 to-purple-800'
      }
    ],
    business: [
      {
        id: 1,
        title: 'Expand Your Business',
        description: 'Grow your enterprise with our support',
        image: 'http://static.photos/business/640x360/1',
        color: 'from-green-600 to-green-800'
      },
      {
        id: 2,
        title: 'Modern Workspace',
        description: 'Set up your dream office',
        image: 'http://static.photos/business/640x360/2',
        color: 'from-green-600 to-green-800'
      },
      {
        id: 3,
        title: 'Business Growth',
        description: 'Scale your operations efficiently',
        image: 'http://static.photos/business/640x360/3',
        color: 'from-green-600 to-green-800'
      }
    ],
    vehicle: [
      {
        id: 1,
        title: 'Premium Vehicles',
        description: 'Drive your dream car today',
        image: 'http://static.photos/transport/640x360/1',
        color: 'from-red-600 to-red-800'
      },
      {
        id: 2,
        title: 'Latest Models',
        description: 'Get behind the wheel of the latest technology',
        image: 'http://static.photos/transport/640x360/2',
        color: 'from-red-600 to-red-800'
      },
      {
        id: 3,
        title: 'Family Vehicles',
        description: 'Safe and comfortable travel for your loved ones',
        image: 'http://static.photos/transport/640x360/3',
        color: 'from-red-600 to-red-800'
      }
    ],
    education: [
      {
        id: 1,
        title: 'Quality Education',
        description: 'Invest in your child\'s future',
        image: 'http://static.photos/education/640x360/1',
        color: 'from-indigo-600 to-indigo-800'
      },
      {
        id: 2,
        title: 'World Class Universities',
        description: 'Study at top institutions globally',
        image: 'http://static.photos/education/640x360/2',
        color: 'from-indigo-600 to-indigo-800'
      },
      {
        id: 3,
        title: 'Skills Development',
        description: 'Enhance your professional skills',
        image: 'http://static.photos/education/640x360/3',
        color: 'from-indigo-600 to-indigo-800'
      }
    ],
    all: [
      {
        id: 1,
        title: 'Home Loans',
        description: 'Buy your dream home with competitive interest rates',
        image: 'http://static.photos/finance/640x360/7',
        color: 'from-blue-600 to-blue-800'
      },
      {
        id: 2,
        title: 'Personal Loans',
        description: 'Quick funds for your personal needs',
        image: 'http://static.photos/finance/640x360/6',
        color: 'from-purple-600 to-purple-800'
      },
      {
        id: 3,
        title: 'Business Loans',
        description: 'Fuel your business growth and expansion',
        image: 'http://static.photos/finance/640x360/8',
        color: 'from-green-600 to-green-800'
      },
      {
        id: 4,
        title: 'Vehicle Loans',
        description: 'Drive your dream car with easy financing options',
        image: 'http://static.photos/finance/640x360/11',
        color: 'from-red-600 to-red-800'
      },
      {
        id: 5,
        title: 'Education Loans',
        description: 'Invest in your future with affordable education financing',
        image: 'http://static.photos/finance/640x360/12',
        color: 'from-indigo-600 to-indigo-800'
      }
    ]
  };

  const slides = allSlides[type] || allSlides.all;

  const getTitleByType = () => {
    const titles = {
      home: 'Explore Beautiful Homes',
      personal: 'Personal Loan Use Cases',
      business: 'Fuel Your Business Growth',
      vehicle: 'Drive Your Dream Vehicle',
      education: 'Invest in Your Education',
      all: 'Explore Our Loan Products'
    };
    return titles[type] || titles.all;
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <div className="bg-gray-100 py-12">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-blue-900 mb-8">{getTitleByType()}</h2>
        <div className="relative w-full h-96 rounded-xl overflow-hidden shadow-2xl">
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className={`absolute w-full h-full transition-opacity duration-500 ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <div className="flex h-full">
                <div className={`w-1/2 bg-gradient-to-r ${slide.color} flex items-center justify-center p-8`}>
                  <div className="text-white text-center">
                    <h2 className="text-4xl font-bold mb-4">{slide.title}</h2>
                    <p className="text-lg mb-6">{slide.description}</p>
                    <button className="bg-yellow-400 text-blue-900 px-8 py-3 rounded-full font-bold hover:bg-yellow-300 transition">
                      Learn More
                    </button>
                  </div>
                </div>
                <div className="w-1/2">
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          ))}

          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-50 hover:bg-opacity-75 text-gray-800 rounded-full p-3 transition z-10"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path>
            </svg>
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-50 hover:bg-opacity-75 text-gray-800 rounded-full p-3 transition z-10"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
            </svg>
          </button>

          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 z-10">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition ${
                  index === currentSlide ? 'bg-yellow-400' : 'bg-white bg-opacity-50 hover:bg-opacity-75'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageCarousel;
