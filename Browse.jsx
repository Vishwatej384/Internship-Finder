import React, { useState, useEffect } from "react";
import Card from "./Card";
import { client, failure } from "./client";
export default function Browse({ edit }) {
  const [params, set] = useState({ q: "", page: 1 }),
    [data, show] = useState(null),
    [error, warn] = useState("");
  useEffect(() => {
    const controller = new AbortController();
    show(null);
    warn("");
    client
      .get("", { params, signal: controller.signal })
      .then((r) => {
        if (!controller.signal.aborted) show(r.data);
      })
      .catch((e) => {
        if (!controller.signal.aborted) warn(failure(e));
      });
    return () => controller.abort();
  }, [params]);
  return (
    <>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          set({ q: e.target.elements.query.value, page: 1 });
        }}
      >
        <input
          aria-label="Search positions"
          name="query"
          maxLength={100}
          placeholder="Role, company or city"
        />{" "}
        <button>Search</button>
      </form>
      {error ? (
        <p role="alert">
          {error} <button onClick={() => set({ ...params })}>Retry</button>
        </p>
      ) : !data ? (
        <p role="status">Loading…</p>
      ) : (
        <>
          {!data.items.length && <p>No matching positions.</p>}
          {data.items.map((row) => (
            <Card key={row._id} row={row} edit={edit} />
          ))}
          <nav>
            <button
              disabled={params.page === 1}
              onClick={() => set({ ...params, page: params.page - 1 })}
            >
              Previous
            </button>{" "}
            Page {params.page}{" "}
            <button
              disabled={!data.more}
              onClick={() => set({ ...params, page: params.page + 1 })}
            >
              Next
            </button>
          </nav>
        </>
      )}
    </>
  );
}
