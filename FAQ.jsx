import React from 'react'
export default function FAQ(){
  const faqs = [
    {q:'Do you offer same-day service?', a:'Yes, subject to availability.'},
    {q:'Are technicians insured?', a:'Yes—all techs are insured and background-checked.'}
  ]
  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">FAQ</h1>
      <div className="space-y-4">
        {faqs.map((f,i)=>(<div key={i}><div className="font-semibold">{f.q}</div><div className="text-gray-700">{f.a}</div></div>))}
      </div>
    </div>
  )
}
