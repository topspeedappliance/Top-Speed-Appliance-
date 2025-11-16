import React from 'react'
import ServiceCard from '../components/ServiceCard.jsx'

const services = [
  {title:'Washer Repair', slug:'washer-repair', desc:'Expert washer repair and maintenance.'},
  {title:'Dryer Repair', slug:'dryer-repair', desc:'Dryer repair and vent cleaning.'},
  {title:'Refrigerator Repair', slug:'refrigerator-repair', desc:'Fridge diagnostics and cooling fixes.'},
  {title:'Oven & Stove Repair', slug:'oven-stove-repair', desc:'Gas and electric ranges serviced.'},
  {title:'Dishwasher Repair', slug:'dishwasher-repair', desc:'Leak and pump repairs.'}
]

export default function Services(){
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Services</h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {services.map(s => <ServiceCard key={s.slug} {...s} />)}
      </div>
    </div>
  )
}
