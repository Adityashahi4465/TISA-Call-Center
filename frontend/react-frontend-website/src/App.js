import { Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { ContactPage } from "./pages";
function App() {
  return (
    <div>
      <ToastContainer />
      <Routes>
        <Route path="/" element={<ContactPage />} />
      </Routes>
    </div>
  );
}

export default App;
