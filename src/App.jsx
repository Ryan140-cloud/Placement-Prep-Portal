// App: defines every route. All routes sit inside <Layout/> so they share
// the loader, navbar and footer. Pages are placeholders for now.
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Home from "./pages/HomePage.jsx";
import Resources from "./pages/ResourcesPage.jsx";
import ResourceDetail from "./pages/ResourceDetailPage.jsx";
import Jobs from "./pages/JobsPage.jsx";
import Dashboard from "./pages/DashboardPage.jsx";
import Login from "./pages/LoginPage.jsx";
import Signup from "./pages/SignupPage.jsx";
import About from "./pages/AboutPage.jsx";
import Contact from "./pages/ContactPage.jsx";
import Privacy from "./pages/PrivacyPage.jsx";
import Terms from "./pages/TermsPage.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Layout renders Navbar + the matched child page (<Outlet/>) + Footer */}
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/resources" element={<Resources />} />
          {/* The page reads its ?query param (e.g. /resource?topic=...) itself */}
          <Route path="/resource" element={<ResourceDetail />} />
          <Route path="/jobs" element={<Jobs />} />
          {/* Only logged-in users may open the dashboard */}
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          {/* Anything else */}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
