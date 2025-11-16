import React from 'react'
export default function Contact(){
  return (
    <div className="max-w-xl">
      <h1 className="text-3xl font-bold mb-4">Contact Us</h1>
      <form className="space-y-4">
        <div>
          <label className="block text-sm">Name</label>
          <input className="w-full border rounded px-3 py-2" placeholder="Your name" />
        </div>
        <div>
          <label className="block text-sm">Email</label>
          <input className="w-full border rounded px-3 py-2" placeholder="you@example.com" />
        </div>
        <div>
          <label className="block text-sm">Message</label>
          <textarea className="w-full border rounded px-3 py-2" rows="4" placeholder="How can we help?"></textarea>
        </div>
        <div>
          <button type="button" className="btn-brand">Send Message</button>
        </div>
      </form>
    </div>
  )
}
