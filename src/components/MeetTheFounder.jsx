import React from 'react';
import images from '../constants/images';

const MeetTheFounder = () => {
  return (
    <section className="bg-gray-50 py-16 px-6 md:px-12 lg:px-24 font-sans text-[#1a1a1a]">
      <div className="max-w-6xl mx-auto">
        {/* Main Heading */}
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-slate-900">
          Meet the Founder
        </h2>

        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-20">
          {/* Image Container with Gradient Border */}
          <div className="relative flex-shrink-0">
            {/* The Outer Glow/Shadow effect */}
            <div className="absolute inset-0 rounded-full blur-2xl bg-purple-200 opacity-50 scale-110"></div>
            
            {/* The Gradient Border Ring */}
            <div className="relative p-1.5 rounded-full bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 shadow-2xl">
              <div className="bg-white rounded-full p-1">
                <img
                  src={images.founder}
                  alt="Halima Ambason"
                  className="w-64 h-64 md:w-80 md:h-80 rounded-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div className="flex-1 text-left">
            <h3 className="text-3xl font-bold mb-6 text-slate-900">
              Halima Ambason
            </h3>
            
            <blockquote className="text-lg md:text-xl leading-relaxed text-gray-700 mb-8 font-normal">
              As a mother, professional, and caregiver at heart, I’ve experienced 
              firsthand how challenging it can be to find safe, reliable, and trusted care. 
              I founded Tendaly to bridge that gap creating a platform where families 
              can confidently connect with caregivers and wellness professionals who 
              truly understand their needs. With Tendaly, we’re not just building 
              technology, we’re building trust, compassion, and peace of mind for 
              every family we serve.
            </blockquote>

            {/* Separator Line */}
            <div className="w-full h-px bg-gray-200 mb-6"></div>

            {/* Footer Info */}
            <div className="space-y-2">
              <p className="text-lg font-semibold text-slate-800">
                Founder & CEO, Tendaly Inc.
              </p>
              
              <a 
                href="mailto:halima@tendaly.com" 
                className="flex items-center gap-2 text-indigo-600 hover:text-indigo-800 transition-colors font-medium"
              >
                <svg 
                  className="w-5 h-5" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24" 
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth="2" 
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                halima@tendaly.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MeetTheFounder;