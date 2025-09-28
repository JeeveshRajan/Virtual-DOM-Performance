import React, { useState } from "react";

function App() {
  const [title, setTitle] = useState("Hello World!");
  const [count, setCount] = useState(0);

  const handleReactClick = () => {
    setTitle("React DOM Updated!");
    setCount(count + 1);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>{title}</h1>
      <button onClick={handleReactClick}>Change Title (React)</button>
      <p>DOM updates: {count}</p>
    </div>
  );
}

export default App;
