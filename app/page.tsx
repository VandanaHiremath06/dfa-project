"use client";
import { useState } from "react";

export default function Home() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");

  function checkDFA() {
    let state = "q0";

    for (let ch of input) {
      if (state === "q0") {
        if (ch === "0") state = "q1";
        else state = "q0";
      } 
      else if (state === "q1") {
        if (ch === "1") state = "q2";
        else state = "q1";
      } 
      else if (state === "q2") {
        if (ch === "0") state = "q1";
        else state = "q0";
      }
    }

    if (state === "q2") setResult("✅ Accepted");
    else setResult("❌ Rejected");
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>DFA Simulator</h1>

      <input
        placeholder="Enter 0/1 string"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <br /><br />

      <button onClick={checkDFA}>Check</button>

      <h2>{result}</h2>
    </div>
  );
}
