import { useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";


function App() {
  const [count, setCount] = useState(0);
  function handleCount() {
    setCount((prev) => prev + 1);
  }
  return (
    <>
      <ContextProvier.Provider value={{ count, handleCount, setCount }}>
        <div>
          <Navbar></Navbar>
          <p> {count} </p>
          <button onClick={() => handleCount()}> Click me {count} </button>
        </div>
      </ContextProvier.Provider>
    </>
  );
}

export default App;
