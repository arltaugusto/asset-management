import { createRoot } from "react-dom/client";
import "./style.css";
import { BrowserRouter } from "react-router";
import { InternalRoutes } from "./routes/";

const App = () => {
  return (
    <div className="w-full h-full">
      <BrowserRouter>
        <InternalRoutes />
      </BrowserRouter>
    </div>
  );
};

createRoot(document.getElementById("app")!).render(<App />);
