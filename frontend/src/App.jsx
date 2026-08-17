import { Routes, Route, Link } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import ServiceCentres from "./pages/ServiceCentres";
import ServiceCentreDetails from "./pages/ServiceCentreDetails";
import BookService from "./pages/BookService";
import AboutContact from "./pages/AboutContact";

function NotFound() {
  return (
    <div className="mx-auto max-w-lg px-5 py-24 text-center">
      <p className="font-display text-5xl font-semibold text-voltage">404</p>
      <h1 className="mt-3 font-display text-xl font-semibold text-ink">Page not found</h1>
      <p className="mt-2 text-ink-soft">The page you're looking for doesn't exist.</p>
      <Link to="/" className="mt-6 inline-block rounded-full bg-voltage px-5 py-2.5 text-sm font-semibold text-circuit-navy">
        Back to home
      </Link>
    </div>
  );
}

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/service-centres" element={<ServiceCentres />} />
          <Route path="/service-centres/:id" element={<ServiceCentreDetails />} />
          <Route path="/book/:centreId" element={<BookService />} />
          <Route path="/about" element={<AboutContact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
