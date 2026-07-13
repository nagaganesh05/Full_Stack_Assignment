import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Orders from "./pages/Orders";
import Payments from "./pages/Payments";
import Menu from "./pages/Menu";
import NotFound from "./pages/NotFound";
function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/orders" element={<Orders />} />

        <Route path="/payments" element={<Payments />} />

        <Route path="/menu" element={<Menu />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
