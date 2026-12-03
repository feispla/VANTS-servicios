import type { ReactNode } from "react";
import { useLocation } from "wouter";

/** Enlace a una sección de la portada (/#id). En la portada desplaza con el ancla nativa;
 * desde otra ruta navega con wouter y la portada desplaza al montar. */
export function SectionLink({
  to,
  className,
  onClick,
  children,
}: {
  to: string;
  className?: string;
  onClick?: () => void;
  children: ReactNode;
}) {
  const [location, navigate] = useLocation();
  return (
    <a
      href={`/#${to}`}
      className={className}
      onClick={(e) => {
        onClick?.();
        if (location !== "/") {
          e.preventDefault();
          navigate(`/#${to}`);
        }
      }}
    >
      {children}
    </a>
  );
}
