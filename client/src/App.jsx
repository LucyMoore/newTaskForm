import React, { useEffect, useState } from 'react'
import { getHelloMessage } from './API'

export default function App() {
  const [message, setMessage] = useState('')

  useEffect(() => {
    getHelloMessage().then((res) => setMessage(res.message))
  }, [])

  return (
    <div className="p-6 font-sans">
      <h1 className="text-2xl font-bold">React + Express + Superagent 🚀</h1>
      <p className="mt-4">Message from server: {message}</p>
    </div>
  )
}
