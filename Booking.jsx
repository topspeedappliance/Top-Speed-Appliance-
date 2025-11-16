import React from 'react'
export default function Booking(){
  return (
    <div className="max-w-xl">
      <h1 className="text-3xl font-bold mb-4">Book an Appointment</h1>
      <form className="space-y-4">
        <div>
          <label className="block text-sm">Full Name</label>
          <input className="w-full border rounded px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm">Phone</label>
          <input className="w-full border rounded px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm">Service</label>
          <select className="w-full border rounded px-3 py-2">
            <option>Washer Repair</option>
            <option>Dryer Repair</option>
            <option>Refrigerator Repair</option>
          </select>
        </div>
        <div>
          <label className="block text-sm">Preferred Date</label>
          <input type="date" className="w-full border rounded px-3 py-2" />
        </div>
        <div>
          <button type="button" className="btn-brand">Request Booking</button>
        </div>
      </form>
    </div>
  )
}
