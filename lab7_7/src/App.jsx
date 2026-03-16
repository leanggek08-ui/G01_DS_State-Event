import React, { useState } from "react";

function App() {
  const [name, setName] = useState("");

  return (
    <main>
      <h1>Upper Case Converter</h1>

      <label>Enter any text!</label>
      <input
        type="text"
        placeholder="Enter text..."
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <p>
        <label>Here is the text in upper case</label>
        <input disabled value={name.toUpperCase()} />
      </p>
    </main>
  );
}

export default App;