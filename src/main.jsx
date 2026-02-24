import { StrictMode } from "react";
import { createRoot } from "react-dom/client"; 
import "./index.css";
import App from "./App.jsx";
// "Import and Rename" 
import { BrowserRouter as Router } from "react-router-dom";

const root = createRoot(document.getElementById("root"));

// "Wrap the App" 
root.render(
  <StrictMode>
    <Router>
      <App />
    </Router>
  </StrictMode>
);