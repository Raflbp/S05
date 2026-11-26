import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Request from "./pages/request";
import Sent from "./pages/Sent";
import Confirmed from "./pages/Confirmed";

const App = () => {
  return (
    <HashRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/request" element={<Request />} />
      <Route path="/enviado" element={<Sent />} />
      <Route path="/confirmada" element={<Confirmed />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
    </HashRouter>
  );
};

export default App;
