import App from "./App.jsx"
import FlyByMousePage from "./pages/FlyByMousePage.jsx"
import BeanPage from "./pages/BeanPage.jsx"
import SupportPage from "./pages/SupportPage.jsx"
import ContactPage from "./pages/ContactPage.jsx"
import NotFoundPage from "./pages/NotFoundPage.jsx"

// One real URL per sheet. Every link between sheets is a plain <a href>, so each
// navigation is a normal page load: the blueprint engine, the vertical snap and the
// visit tracker all start fresh. Production serves index.html for these paths via
// vercel.json (keep the two lists in step); anything else is a real 404 there.
const routes = {
  "/": App,
  "/fly-by-mouse": FlyByMousePage,
  "/bean": BeanPage,
  "/support": SupportPage,
  "/contact": ContactPage,
}

// Old addresses that still work. BEAN! was called UTI through 1.0.1; production
// answers /uti with a permanent redirect to /bean (vercel.json), and this covers
// the dev server and any visit that reaches the page itself.
const aliases = {
  "/uti": "/bean",
}

export function resolveRoute(pathname) {
  const clean = pathname.replace(/\/+$/, "").toLowerCase() || "/"
  return routes[aliases[clean] || clean] || NotFoundPage
}
