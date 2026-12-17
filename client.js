import axios from "axios";
export const client = axios.create({
  baseURL: "/api/internships",
  timeout: 10000,
});
export function failure(err) {
  return (
    err.response?.data?.error ||
    "Request failed. Check your connection and retry."
  );
}
