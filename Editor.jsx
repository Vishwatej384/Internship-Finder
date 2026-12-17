import React, { useState } from "react";
import { client, failure } from "./client";
export default function Editor({ row, close }) {
  const [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  async function save(e) {
    e.preventDefault();
    const { token, ...data } = Object.fromEntries(
      new FormData(e.currentTarget),
    );
    const remove = e.nativeEvent.submitter?.value === "delete";
    if (remove && !confirm("Delete this listing permanently?")) return;
    setBusy(true);
    try {
      await client({
        method: remove ? "delete" : row ? "put" : "post",
        url: row ? "/" + row._id : "",
        data: remove ? undefined : data,
        headers: { Authorization: "Bearer " + token },
      });
      close(true);
    } catch (err) {
      setError(failure(err));
      setBusy(false);
    }
  }
  return (
    <form onSubmit={save}>
      <fieldset disabled={busy}>
        <legend>{row ? "Edit position" : "New position"}</legend>
        {["title", "company", "location"].map((key) => (
          <label key={key}>
            {key}
            <input
              required
              maxLength={120}
              name={key}
              defaultValue={row?.[key]}
            />
          </label>
        ))}
        <label>
          Description
          <textarea
            required
            maxLength={5000}
            name="description"
            defaultValue={row?.description}
          />
        </label>
        <label>
          Editor token
          <input type="password" name="token" required autoComplete="off" />
        </label>
        {error && <p role="alert">{error}</p>}
        <button>Save</button>{" "}
        {row && (
          <button value="delete" formNoValidate>
            Delete
          </button>
        )}{" "}
        <button type="button" onClick={() => close(false)}>
          Cancel
        </button>
      </fieldset>
    </form>
  );
}
