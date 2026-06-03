import * as React from "react";

const BP = 768;

export function useIsMobile() {
  const [m, setM] = React.useState<boolean | undefined>(undefined);
  React.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${BP - 1}px)`);
    const fn = () => setM(window.innerWidth < BP);
    mql.addEventListener("change", fn);
    setM(window.innerWidth < BP);
    return () => mql.removeEventListener("change", fn);
  }, []);
  return !!m;
}
