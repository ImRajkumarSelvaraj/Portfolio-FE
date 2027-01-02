import {
  HashRouter,
  Routes,
  Route,
  useLocation,
  Navigate,
} from "react-router-dom";
import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./components/Home";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects, { projects } from "./components/Projects";
import ProjectDetails from "./components/ProjectDetails";
import Contact from "./components/Contact";
import Assistant from "./components/AIAssistant";
import ChatWidget from "./components/ChatWidget";
import "./style.css";

const ROUTE_TITLES: Record<string, string> = {
  "/": "Rajkumar Selvaraj | Java Backend Engineer",
  "/experience": "Experience | Rajkumar Selvaraj",
  "/projects": "Projects | Rajkumar Selvaraj",
  "/skills": "Skills | Rajkumar Selvaraj",
  "/about": "About | Rajkumar Selvaraj",
  "/contact": "Contact | Rajkumar Selvaraj",
  "/ai": "AI Assistant | Rajkumar Selvaraj",
};

function getPageTitle(pathname: string): string {
  if (pathname.startsWith("/projects/")) {
    const id = pathname.slice("/projects/".length);
    const project = projects.find((item) => item.id === id);
    if (project) return `${project.title} | Rajkumar Selvaraj`;
  }
  return ROUTE_TITLES[pathname] || ROUTE_TITLES["/"];
}

function Layout() {
  const { pathname } = useLocation();
  useEffect(() => {
    document.title = getPageTitle(pathname);
    window.scrollTo(0, 0);
    document.getElementById("main")?.focus({ preventScroll: true });
  }, [pathname]);
  return (
    <>
      <a
        href="#main"
        className="skip"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("main")?.focus();
        }}
      >
        Skip to content
      </a>
      <Navbar />
      <main tabIndex={-1} id="main" className="wrap">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/experience" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:id" element={<ProjectDetails />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/ai" element={<Assistant />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
      {pathname !== "/ai" && <ChatWidget />}
    </>
  );
}
export default function App() {
  return (
    <HashRouter>
      <Layout />
    </HashRouter>
  );
}
