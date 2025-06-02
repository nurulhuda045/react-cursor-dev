import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "../boiler-plates/context_bp/AuthContext";
import Router from "../boiler-plates/routes_bp/Router";
import { ToastProvider } from "../boiler-plates/context_bp/ToastContext";
import Header from "../boiler-plates/header_bp/Header";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ToastProvider>
          <div className="app">
            <Header />
            <main className="app__main">
              <Router />
            </main>
          </div>
        </ToastProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
