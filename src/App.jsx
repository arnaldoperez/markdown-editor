import { useState, useRef } from "react";
import Markdown from "react-markdown";

import "./App.css";

function App() {
  //const [mdText, setMdText]=useState("")
  const [plainText, setPlainText] = useState("");
  const mdRef = useRef(null);

  const handleCopyButton = async () => {
    //navigator.clipboard.writeText(mdRef.current.innerText).then(()=>alert("Rich text copied"))
    const html = new Blob([mdRef.current.innerHTML], { type: "text/html" });
    const text = new Blob([mdRef.current.innerText], { type: "text/plain" });
    const data = new ClipboardItem({ "text/html": html, "text/plain": text });
    await navigator.clipboard.write([data]);
    alert("Text copied");
  };

  return (
    <div id="app">
      <div id="tools">
        <button onClick={handleCopyButton}>Copy</button>
        <button onClick={() => setPlainText("")}>Clear</button>
      </div>

      <div className="textboxes">
        <div id="textInput">
          <h2>Plain Text Input</h2>
          <textarea onChange={(e) => setPlainText(e.target.value)} />
        </div>
        <div id="textOutput" ref={mdRef}>
          <h2>Rich Text Output</h2>
          <div>

          <Markdown>{plainText}</Markdown>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
