
  import { createRoot } from "react-dom/client";
  import App from "./app/App";
  // @ts-ignore: allow side-effect CSS import in Vite project
  import "./styles/index.css";

  createRoot(document.getElementById("root")!).render(<App />);
  