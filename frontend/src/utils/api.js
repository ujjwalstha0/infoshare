export async function sendChatMessage(message) {
  try {
    const response = await fetch("http://127.0.0.1:8000/rag/query/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: message }),
    })
    if (!response.ok) {
      const errorData = await response.json()
      return {success: false, answer: `Error: ${errorData.detail || "Failed"}`}
    }
    const data = await response.json()
    return {success: true, answer: data.answer || "No answer"}
  } catch (error) {
    return {success: false, answer: "Network error"}
  }
}
