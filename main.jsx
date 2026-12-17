import "./style.css";
import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import Editor from "./Editor";
import Browse from "./Browse";
function App() {
  const [row, edit] = useState(undefined),
    [saved, notify] = useState(false);
  return (
    <>
      <header>
        <h1>Internship Finder</h1>
        {row === undefined && (
          <button onClick={() => edit(null)}>New position</button>
        )}
      </header>
      {row === undefined ? (
        <>
          {saved && <p role="status">Changes saved</p>}
          <Browse edit={edit} />
        </>
      ) : (
        <Editor
          row={row}
          close={(ok) => {
            notify(ok);
            edit(undefined);
          }}
        />
      )}
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
