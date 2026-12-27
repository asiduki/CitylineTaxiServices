import { Routes, Route, Navigate } from "react-router-dom";
import { pages } from "./data";
import Page from "./Page";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Floating from "./components/FloatingWhatsApp";
export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        {pages.map((p) => (
          <Route key={p.path} path={p.path} element={<Page page={p} />} />
        ))}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
      <Floating />
    </>
  );
}
