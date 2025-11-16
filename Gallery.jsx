import React from 'react'
export default function Gallery(){
  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Gallery</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="h-32 bg-gray-100 rounded">Image 1</div>
        <div className="h-32 bg-gray-100 rounded">Image 2</div>
        <div className="h-32 bg-gray-100 rounded">Image 3</div>
        <div className="h-32 bg-gray-100 rounded">Image 4</div>
      </div>
    </div>
  )
}
