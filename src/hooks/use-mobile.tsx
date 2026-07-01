// hookzinho pra saber se ta em tela de celular
// (usa 768px de breakpoint, igual o md do tailwind)
import * as React from "react";

const BREAKPOINT = 768;

export function useIsMobile() {
  const [mobile, setMobile] = React.useState<boolean | undefined>(undefined);

  React.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${BREAKPOINT - 1}px)`);
    const handler = () => setMobile(window.innerWidth < BREAKPOINT);
    mql.addEventListener("change", handler);
    // primeira leitura, senao volta undefined no SSR
    setMobile(window.innerWidth < BREAKPOINT);
    return () => mql.removeEventListener("change", handler);
  }, []);

  return !!mobile;
}
