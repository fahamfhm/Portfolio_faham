import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import About from "@/components/About";
import AllProjects from "@/components/AllProjects";
import BackToTop from "@/components/BackToTop";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import LoadingScreen from "@/components/LoadingScreen";
import MobileMenu from "@/components/MobileMenu";
import ProjectDetail from "@/components/ProjectDetail";
import Projects from "@/components/Projects";
import Rail from "@/components/Rail";
import Skills from "@/components/Skills";
import TopBar from "@/components/TopBar";
import ThemeToggle, { type Theme } from "@/components/ThemeToggle";
import WorkCredentials from "@/components/WorkCredentials";
import { projects } from "@/data/projects";
import { nav } from "@/data/site";
import { useReveal } from "@/hooks/useReveal";
import { useScrollState } from "@/hooks/useScrollState";

const HASH_RE = /^#\/project\/(.+)$/;
const ALL_PROJECTS_HASH = "#/projects/all";
const THEME_STORAGE_KEY = "portfolio-theme";

export default function App() {
  const ids = nav.map((n) => n.id);
  const { active, stuck, showTop } = useScrollState(ids);
  useReveal();

  const [theme, setTheme] = useState<Theme>(() =>
    window.localStorage.getItem(THEME_STORAGE_KEY) === "light" ? "light" : "dark"
  );
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [detailId, setDetailId] = useState<string | null>(null);
  const [allProjectsOpen, setAllProjectsOpen] = useState(false);
  const pushed = useRef(false);
  const finishLoading = useCallback(() => setLoading(false), []);

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  useEffect(() => {
    const sync = () => {
      const match = HASH_RE.exec(window.location.hash);
      setDetailId(match ? match[1] : null);
      setAllProjectsOpen(window.location.hash === ALL_PROJECTS_HASH);
      if (!match) pushed.current = false;
    };
    sync();
    window.addEventListener("popstate", sync);
    window.addEventListener("hashchange", sync);
    return () => {
      window.removeEventListener("popstate", sync);
      window.removeEventListener("hashchange", sync);
    };
  }, []);

  // Deep links such as #projects should land on their section after first paint.
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash || HASH_RE.test(hash)) return;
    const id = hash.slice(1);
    if (!id) return;
    const frame = requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView();
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const open = useCallback((id: string) => {
    if (!projects.some((p) => p.id === id)) return;
    window.history.pushState({ project: id }, "", `#/project/${id}`);
    pushed.current = true;
    setDetailId(id);
    setMenuOpen(false);
  }, []);

  const close = useCallback(() => {
    const state = window.history.state as { project?: string } | null;
    if (pushed.current && state?.project) {
      window.history.back();
    } else {
      window.history.replaceState(
        null,
        "",
        `${window.location.pathname}${window.location.search}#projects`
      );
      setDetailId(null);
      pushed.current = false;
    }
  }, []);

  const openAllProjects = useCallback(() => {
    window.history.pushState({ allProjects: true }, "", ALL_PROJECTS_HASH);
    pushed.current = true;
    setAllProjectsOpen(true);
    setDetailId(null);
  }, []);

  const closeAllProjects = useCallback(() => {
    if (window.history.state?.allProjects) {
      window.history.back();
    } else {
      window.history.replaceState(null, "", "#projects");
      setAllProjectsOpen(false);
      pushed.current = false;
    }
  }, []);

  const activeProject = detailId ? (projects.find((p) => p.id === detailId) ?? null) : null;
  const dialogOpen = menuOpen || Boolean(activeProject);

  useEffect(() => {
    document.body.classList.toggle("is-locked", dialogOpen);
    return () => document.body.classList.remove("is-locked");
  }, [dialogOpen]);

  return (
    <>
      {loading ? <LoadingScreen onComplete={finishLoading} /> : null}

      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <div className="veil" aria-hidden="true" />

      <Rail items={nav} active={active} />
      <TopBar
        active={active}
        stuck={stuck}
        menuOpen={menuOpen}
        onOpenMenu={() => setMenuOpen(true)}
      />

      <main id="main-content">
        {allProjectsOpen ? (
          <AllProjects onClose={closeAllProjects} onOpen={open} />
        ) : (
          <>
            <Hero />
            <About />
            <WorkCredentials />
            <Skills />
            <Projects onOpen={open} onViewAll={openAllProjects} />
            <Certifications />
            <Contact theme={theme} />
          </>
        )}
      </main>

      <Footer />

      <ThemeToggle
        theme={theme}
        onToggle={() => setTheme((current) => (current === "dark" ? "light" : "dark"))}
        backToTopVisible={showTop}
      />
      <BackToTop visible={showTop} />

      {menuOpen ? <MobileMenu active={active} onClose={() => setMenuOpen(false)} /> : null}

      {activeProject ? <ProjectDetail project={activeProject} onClose={close} /> : null}
    </>
  );
}
