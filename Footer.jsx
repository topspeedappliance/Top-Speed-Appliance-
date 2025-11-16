import React from 'react'
export default function Footer(){
  return (
    <footer className="bg-gray-900 text-white mt-8">
      <div className="container mx-auto px-4 py-6 flex flex-col md:flex-row justify-between">
        <div>
          <h3 className="font-bold">Top Speed Appliance</h3>
          <p className="text-sm">© {new Date().getFullYear()} Top Speed Appliance. All rights reserved.</p>
        </div>
        <div className="text-sm">
          <p>Email: info@topspeedappliance.com</p>
          <p>Phone: (555) 555-5555</p>
        </div>
      </div>
    </footer>
  )
}
