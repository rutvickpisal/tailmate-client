import "./index.css";
import ReactDOM from "react-dom/client";
import AppRoutes from "./Routes";
import { AuthProvider } from "./context/AuthContext";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <AuthProvider>
    <AppRoutes />
  </AuthProvider>
);
