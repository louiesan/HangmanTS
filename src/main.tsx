import { createRoot } from "react-dom/client";
import GlobalGame from "./gameContext/context.tsx";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <GlobalGame>
    <App />
  </GlobalGame>
);
