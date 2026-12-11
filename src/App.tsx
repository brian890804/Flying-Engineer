import { CssBaseline, ThemeProvider } from "@mui/material";
import {
  Suspense,
  createContext,
  lazy,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import "./App.css";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import theme from "./theme/theme";

const Services = lazy(() => import("./components/Services"));
const Gallery = lazy(() => import("./components/Gallery"));
const About = lazy(() => import("./components/About"));
const Faq = lazy(() => import("./components/Faq"));
const Contact = lazy(() => import("./components/Contact"));
const Footer = lazy(() => import("./components/Footer"));

// 預渲染的頁面一開始就要有完整內容（爬蟲才讀得到、hydrate 才對得上），
// 只有純 client 渲染時才延後到捲動接近時才載入。
const PrerenderContext = createContext(false);

const DeferSection: React.FC<{
  children: React.ReactNode;
  rootMargin?: string;
}> = ({ children, rootMargin = "300px" }) => {
  const prerendered = useContext(PrerenderContext);
  const [visible, setVisible] = useState(prerendered);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return;

    const observer = new IntersectionObserver(
      (entries: IntersectionObserverEntry[]) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin, visible]);

  return <div ref={ref}>{visible ? children : null}</div>;
};

function App({ prerendered = false }: { prerendered?: boolean }) {
  return (
    <PrerenderContext.Provider value={prerendered}>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Navbar />
      <main>
        <Hero />
        <DeferSection>
          <Suspense fallback={null}>
            <Gallery />
          </Suspense>
        </DeferSection>
        <DeferSection>
          <Suspense fallback={null}>
            <Services />
          </Suspense>
        </DeferSection>
        <DeferSection>
          <Suspense fallback={null}>
            <About />
          </Suspense>
        </DeferSection>
        <DeferSection>
          <Suspense fallback={null}>
            <Faq />
          </Suspense>
        </DeferSection>
        <DeferSection>
          <Suspense fallback={null}>
            <Contact />
          </Suspense>
        </DeferSection>
      </main>
      <DeferSection>
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </DeferSection>
    </ThemeProvider>
    </PrerenderContext.Provider>
  );
}

export default App;
