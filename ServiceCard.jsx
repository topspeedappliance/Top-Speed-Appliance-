import React from 'react'
import { Link } from 'react-router-dom'
export default function ServiceCard({title, slug, desc}){
  return (
    <div className="border rounded-lg p-4">
      <h3 className="font-semibold text-lg">{title}</h3>
      <p className="text-sm text-gray-600 mt-2">{desc}</p>
      <Link to={`/services/${slug}`} className="inline-block mt-4 text-brand-dark hover:underline">View Details →</Link>
    </div>
  )
}
