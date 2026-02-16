import axios from "axios";

// Support both Vite (import.meta.env) and Jest/node (process.env) without direct import.meta reference in Node
function getBaseURL() {
  // If running in browser (Vite)
  if (
    typeof window !== "undefined" &&
    typeof import.meta !== "undefined" &&
    import.meta.env &&
    import.meta.env.VITE_API_URL
  ) {
    return import.meta.env.VITE_API_URL;
  }
  // If running in Node (Jest)
  if (
    typeof process !== "undefined" &&
    process.env &&
    process.env.VITE_API_URL
  ) {
    return process.env.VITE_API_URL;
  }
  return "http://localhost:5000/api";
}

const baseURL = getBaseURL();

const instance = axios.create({
  baseURL,
  withCredentials: true,
});

export default instance;
