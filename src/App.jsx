import { useState } from "react";
import "./App.css";

function App() {
  const [item, setItem] = useState([]);
  const [input, setInput] = useState("");

  const addHandle = () => {
    if (input.trim() === "") return;

    setItem((prevItems) => [...prevItems, input]);
    setInput("");
  };

  
  return (
    <>
      <h1> List of products</h1>
      <div>
        <input
          className="input"
          type="text"
          value={item}
          onChange={e=> setInput(e.target.value)}
        ></input>
      </div>
      <button className="button" onClick={addHandle()}>
        Add Item
      </button>
      {console.log(item, "items")}
      {/* <ul>
        {item.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul> */}
    </>
  );
}

export default App;
