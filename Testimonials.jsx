import React from 'react'
export default function Testimonials(){
  const items = [
    {name:'Jane D', text:'Quick and honest service!'},
    {name:'Mark R', text:'Fixed my fridge the same day.'}
  ]
  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Testimonials</h1>
      <div className="space-y-4">
        {items.map((it,i)=>(
          <div key={i} className="p-4 border rounded">{it.text}<div className="text-sm text-gray-600 mt-2">— {it.name}</div></div>
        ))}
      </div>
    </div>
  )
}
