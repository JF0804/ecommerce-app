import { StrictMode, useEffect } from "react";
import { createRoot } from "react-dom/client";
import Lenis from "@studio-freight/lenis";
import "./index.css";
import App from "./App";

function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({
  duration: 1.2,
});


function raf(time: number) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

const id = requestAnimationFrame(raf);

return () => {
  cancelAnimationFrame(id);
  lenis.destroy();
};

    return () => {
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <SmoothScroll>
      <App />
    </SmoothScroll>
  </StrictMode>
);
