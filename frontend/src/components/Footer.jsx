import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-circuit-navy text-porcelain/70">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-3">
        <div>
          <div className="mb-3 flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-voltage text-circuit-navy font-display font-bold text-sm">
              ⚡
            </span>
            <span className="font-display font-semibold text-porcelain">EV MITRA</span>
          </div>
          <p className="text-sm leading-relaxed">
            Find trusted EV service centres near you — compare, book, and get back on the road.
          </p>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold text-porcelain">Explore</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/service-centres" className="hover:text-voltage">Service Centres</Link></li>
            <li><Link to="/about" className="hover:text-voltage">About & Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold text-porcelain">Contact</h4>
          <ul className="space-y-2 text-sm font-mono">
            <li>support@evmitra.in</li>
            <li>+91 80000 12345</li>
            <li>Bengaluru, India</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-4 text-center text-xs">
        © {new Date().getFullYear()} EV Mitra. Built for the Full Stack Developer Intern assessment.
      </div>
    </footer>
  );
}
