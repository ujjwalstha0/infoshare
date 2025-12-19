import { useState } from "react"

export function useChat() {
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(false)
  
  const sendMessage = async (query) => {
    setLoading(true)
    try {
      const res = await fetch("http://127.0.0.1:8000/rag/query/", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({query})
      })
      const data = await res.json()
      setMessages(prev => [...prev, {sender: "bot", text: data.answer}])
    } catch (e) {
      setMessages(prev => [...prev, {sender: "bot", text: "Error: " + e.message}])
    }
    setLoading(false)
  }
  
  return {messages, loading, sendMessage}
}
