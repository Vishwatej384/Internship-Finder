import React from "react";
export default function Card({ row, edit }) {
  return (
    <article>
      <small>
        {row.company} · {row.location}
      </small>
      <h2>{row.title}</h2>
      <details>
        <summary>View position</summary>
        <p>{row.description}</p>
        <button onClick={() => edit(row)}>Manage</button>
      </details>
    </article>
  );
}
