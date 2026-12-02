import { useMemo, useState } from "react";
import { Route, Switch } from "wouter";
import { AsistenteContext } from "./components/AsistenteContext";
import { AsistenteWidget } from "./components/AsistenteWidget";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Home } from "./pages/Home";
import { NotFound } from "./pages/NotFound";
import { Soporte } from "./pages/Soporte";

export function App() {
  const [abierto, setAbierto] = useState(false);
  const asistente = useMemo(
    () => ({
      abierto,
      abrir: () => setAbierto(true),
      cerrar: () => setAbierto(false),
      alternar: () => setAbierto((v) => !v),
    }),
    [abierto],
  );

  return (
    <AsistenteContext.Provider value={asistente}>
      <Header />
      <main>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/soporte" component={Soporte} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
      <AsistenteWidget />
    </AsistenteContext.Provider>
  );
}
