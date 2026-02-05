'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            <Link href="/" className="text-xl font-bold text-green-700 hover:text-green-800 transition-colors">
              Penton Grafton Parish Council
            </Link>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:space-x-8">
            <Link href="#about" className="text-gray-700 hover:text-green-600 transition-colors font-medium">
              About
            </Link>
            <Link href="#village-hall" className="text-gray-700 hover:text-green-600 transition-colors font-medium">
              Village Hall
            </Link>
            <Link href="#church" className="text-gray-700 hover:text-green-600 transition-colors font-medium">
              Church
            </Link>
            <Link href="#fairground" className="text-gray-700 hover:text-green-600 transition-colors font-medium">
              Fairground Centre
            </Link>
            <Link href="#contact" className="text-gray-700 hover:text-green-600 transition-colors font-medium">
              Contact
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-green-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-green-500"
              aria-expanded={isMenuOpen}
              aria-label="Toggle navigation menu"
            >
              <span className="sr-only">Open main menu</span>
              {!isMenuOpen ? (
                <svg className="block h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              ) : (
                <svg className="block h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-4">
            <div className="flex flex-col space-y-3">
              <Link 
                href="#about" 
                className="text-gray-700 hover:text-green-600 hover:bg-gray-50 px-3 py-2 rounded-md transition-colors font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </Link>
              <Link 
                href="#village-hall" 
                className="text-gray-700 hover:text-green-600 hover:bg-gray-50 px-3 py-2 rounded-md transition-colors font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Village Hall
              </Link>
              <Link 
                href="#church" 
                className="text-gray-700 hover:text-green-600 hover:bg-gray-50 px-3 py-2 rounded-md transition-colors font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Church
              </Link>
              <Link 
                href="#fairground" 
                className="text-gray-700 hover:text-green-600 hover:bg-gray-50 px-3 py-2 rounded-md transition-colors font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Fairground Centre
              </Link>
              <Link 
                href="#contact" 
                className="text-gray-700 hover:text-green-600 hover:bg-gray-50 px-3 py-2 rounded-md transition-colors font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
