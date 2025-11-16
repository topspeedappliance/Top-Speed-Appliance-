import React from 'react'
import { Link } from 'react-router-dom'
export default function Hero(){
  return (
    <section className="bg-gradient-to-r from-white to-[var(--brand-light)] rounded-lg p-8 shadow-md">
      <div className="md:flex md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl md:text-5xl font-extrabold">Fast, Reliable Appliance Repair</h1>
          <p className="mt-4 text-lg text-gray-700">Same-day service for washers, dryers, refrigerators, ovens, and more.</p>
          <div className="mt-6 flex gap-3">
            <Link to="/booking" className="btn-brand">Book Service</Link>
            <Link to="/contact" className="px-4 py-2 border rounded-lg">Contact Us</Link>
          </div>
        </div>
        <div className="mt-6 md:mt-0">
          <img alt="technician" src="/src/assets/technician-placeholder.png" className="w-56 h-40 object-cover rounded-lg shadow-sm"/>
        </div>
      </div>
    </section>
  )
}
