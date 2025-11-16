import React from 'react'
import { useParams } from 'react-router-dom'

const serviceData = {
  'washer-repair': {title:'Washer Repair', content:'We fix drum, motor, leaks, and spin issues.'},
  'dryer-repair': {title:'Dryer Repair', content:'Heating elements, belts, and sensors.'},
  'refrigerator-repair': {title:'Refrigerator Repair', content:'Cooling, compressor, and temperature issues.'},
  'oven-stove-repair': {title:'Oven & Stove Repair', content:'Gas/electric range diagnostics and repair.'},
  'dishwasher-repair': {title:'Dishwasher Repair', content:'Pumps, seals, and drainage problems.'}
}

export default function ServiceDetail(){
  const { slug } = useParams()
  const data = serviceData[slug] || {title:'Service', content:'Details coming soon.'}
  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">{data.title}</h1>
      <p className="text-gray-700">{data.content}</p>
      <div className="mt-6">
        <a href="/booking" className="btn-brand">Book this service</a>
      </div>
    </div>
  )
}
