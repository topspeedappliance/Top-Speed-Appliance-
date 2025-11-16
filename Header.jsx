import React from 'react'
import { Link } from 'react-router-dom'
export default function Header(){
  return (
    <header className="bg-white border-b">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <svg width="40" height="40" viewBox="0 0 24 24" className="header-brand"><rect width="24" height="24" rx="4" fill="#d62828"/></svg>
          <div>
            <div className="font-bold text-lg">Top Speed Appliance</div>
            <div className="text-sm text-gray-600">Fast • Reliable • Professional</div>
          </div>
        </Link>
        <nav className="hidden md:flex gap-4 items-center">
          <Link to="/services" className="hover:underline">Services</Link>
          <Link to="/about" className="hover:underline">About</Link>
          <Link to="/booking" className="btn-brand">Book Now</Link>
        </nav>
        <div className="md:hidden">
          <Link to="/booking" className="btn-brand">Book</Link>
        </div>
      </div>
    </header>
  )
}
