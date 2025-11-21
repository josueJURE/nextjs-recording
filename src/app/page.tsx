"use client";

import { useState } from "react";

export default function Page() {
  const [value, setValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [aiResponse, setAIresponse] = useState("");
  const [error, setError] = useState("");
  const [saveJoke, setSaveJoke] = useState(false);

  const handleSendingJoke = async () => {
    setSaveJoke(true);
    const response = await fetch("/api/db", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ joke: aiResponse }),
    });
    const data = await response.json();
    console.log(data);
  };

 

  const onClick = async () => {
    console.log(value);

    // Show loading message
    setIsLoading(true);

    try {
      const response = await fetch("/api/userInput", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ input: value }),
      });

      const data = await response.json();
      console.log(data);

      // Display the AI response
      if (data.response && data.status === "ok") {
        setAIresponse(data.response);
      } else if (data.error) {
        setError(data.error);
      }
    } catch (e: any) {
      console.error("Error sending input:", e);
      setError(e.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container">
      <h1>OpenAI Chat</h1>
      <div className="input-section">
        <input
          type="text"
          id="input"
          placeholder="Enter your message here..."
          onChange={(e) => {
            e.preventDefault();
            setValue(e.target.value);
          }}
        />
        <button id="btn" onClick={onClick} disabled={isLoading}>
          Send
        </button>
      </div>
      <div className="response-section">
        <h2>AI Response: {aiResponse}</h2>
        {isLoading && <div className="loading">Loading...</div>}
        {aiResponse && <div className="response">{aiResponse}</div>}
        {aiResponse && (
          <button onClick={handleSendingJoke} className="response">
            Save joke
          </button>
        )}
        {error && <div className="error">Error: {error}</div>}
      </div>
    </div>
  );
}
