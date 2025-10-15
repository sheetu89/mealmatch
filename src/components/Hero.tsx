import React from 'react';
import { useNavigate } from 'react-router-dom';

export function Hero() {
  const navigate = useNavigate();
  
  return (
    <div className="relative bg-white overflow-hidden">
      <div className="grid lg:grid-cols-2 items-center max-w-7xl mx-auto">
        {/* Content Section */}
        <div className="relative z-10 pb-6 bg-white sm:pb-12 md:pb-16 lg:pb-20 px-4 sm:px-6 lg:px-6">
          <main className="mt-6 sm:mt-10 md:mt-12 lg:mt-16 xl:mt-20">
            <div className="sm:text-center lg:text-left">
              <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
                <span className="block">Share meals,</span>
                <span className="block text-green-600">Spread smiles</span>
              </h1>
              <p className="mt-2 text-base text-gray-500 sm:mt-4 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-4 md:text-xl lg:mx-0">
                Join our mission to reduce food waste and feed those in need. Connect with local food donors and recipients in your community.
              </p>
              <div className="mt-4 sm:mt-6 sm:flex sm:justify-center lg:justify-start">
                <div className="rounded-md shadow">
                  <button
                    onClick={() => navigate('/donate')}
                    className="w-full flex items-center justify-center px-6 py-2 border border-transparent text-base font-medium rounded-md text-white bg-green-600 hover:bg-green-700 md:py-3 md:text-lg md:px-8"
                  >
                    Donate Food
                  </button>
                </div>
                <div className="mt-2 sm:mt-0 sm:ml-2">
                  <button
                    onClick={() => navigate('/request')}
                    className="w-full flex items-center justify-center px-6 py-2 border border-transparent text-base font-medium rounded-md text-green-700 bg-green-100 hover:bg-green-200 md:py-3 md:text-lg md:px-8"
                  >
                    Available Food
                  </button>
                </div>
              </div>
            </div>
          </main>
        </div>
        {/* Image Section */}
        <div className="lg:relative lg:inset-y-0 lg:right-0">
          <img
            className="h-48 w-full object-contain sm:h-64 md:h-80 lg:w-full lg:h-full"
            src="assets/hero.svg"
            alt="Hero Image"
          />
        </div>
      </div>
    </div>
  );
}