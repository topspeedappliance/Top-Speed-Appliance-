import React from 'react'
import Hero from '../components/Hero.jsx'
import ServiceCard from '../components/ServiceCard.jsx'

export default function Home(){
  const services = [
    {title:'Washer Repair', slug:'washer-repair', desc:'Fast washer diagnosis and repair.'},
    {title:'Dryer Repair', slug:'dryer-repair', desc:'Dryer heating and drum issues fixed.'},
    {title:'Refrigerator Repair', slug:'refrigerator-repair', desc:'Cooling and compressor services.'},
  ]
  return (
    <div className="space-y-8">
      <Hero />
      <section>
        <h2 className="text-2xl font-bold mb-4">Our Services</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {services.map(s => <ServiceCard key={s.slug} {...s} />)}
        </div>
      </section>
      <section>
        <h2 className="text-2xl font-bold mb-4">Why choose Top Speed Appliance?</h2>
        <ul className="list-disc pl-6 text-gray-700">
          <li>Experienced, background-checked technicians</li>
          <li>Same-day appointments available</li>
          <li>Transparent pricing and warranties</li>
        </ul>
      </section>
    </div>
  )
}
