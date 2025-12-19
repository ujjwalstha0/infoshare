import React from "react"
import { Navigation } from "../components/Navigation.jsx"
import { HeroSection } from "../components/HeroSection.jsx"
import { ChatSection } from "../components/ChatSection.jsx"


export function Home() {
  return (
    <div>
      <Navigation />
      <div style={{display: "flex", gap: "20px", padding: "20px", maxWidth: "1200px", margin: "0 auto"}}>
        <div style={{flex: 1}}>
          <HeroSection />
        </div>
        <div style={{flex: 1}}>
          <ChatSection />
        </div>
      </div>
    </div>
  )
}
