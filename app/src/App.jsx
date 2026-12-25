import { Suspense, lazy, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { portalModules } from "./Portal/modules.jsx";
import ModuleRoute from "./Portal/ModuleRoute.jsx";
import Home from "./Home/Home";
import MarketingPage, { NotFound } from "./Marketing/MarketingPage";
import { marketingPages } from "./Marketing/content.mjs";
import PageSeo from "./Marketing/PageSeo";
const PortalLoading = lazy(() => import("./Portal/PortalLoading"));
import { useTheme } from "./context/ThemeContext.jsx";

const PortalLayout = lazy(() => import("./Portal/PortalLayout.jsx"));
const PortalHome = lazy(() => import("./Portal/PortalHome.jsx"));
const Account = lazy(() => import("./Portal/Account.jsx"));
const AnalyticsDashboard = lazy(() => import("./Analytics/AnalyticsDashboard.jsx"));
const OrtCareer = lazy(() => import("./Career/OrtCareer.jsx"));
const FinanceDashboard = lazy(() => import("./Finance/FinanceDashboard.jsx"));
const CommercialPortal = lazy(() => import("./CRM/CommercialPortal.jsx"));
const Assignments = lazy(() => import("./Portal/Assignments.jsx"));
const Login = lazy(() => import("./Login/Login.jsx"));
import Contacto from "./Contacto/Contacto.jsx";
import Cotizar from "./Cotizar/Cotizar.jsx";

function App() {
  const { theme } = useTheme();

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <>
    <PageSeo/>
    <Suspense fallback={<Suspense fallback={<div role="status" aria-label="Cargando" />}><PortalLoading/></Suspense>}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/panel" element={<PortalLayout />}>
          <Route index element={<PortalHome />} />
          <Route path="cuenta" element={<Account />} />
          <Route path="analitica" element={<AnalyticsDashboard />} />
          {portalModules.map(module=><Route key={module.id} path={module.path.replace('/panel/','')} element={<ModuleRoute id={module.id}/>}/>)}
          <Route path="finanzas" element={<FinanceDashboard />} />
          <Route path="trabajo" element={<OrtCareer />} />
          <Route path="comercial" element={<CommercialPortal />} />
          <Route path="prospeccion" element={<Navigate to="/panel/mensajes?vista=prospectos" replace />} />
          <Route path="asignaciones" element={<Assignments />} />
        </Route>
        <Route path="/login" element={<Login />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/cotizar" element={<Cotizar />} />
        {marketingPages.map(page=><Route key={page.path} path={page.path} element={<MarketingPage/>}/>)}
        <Route path="*" element={<NotFound/>}/>
      </Routes>
    </Suspense>
    </>
  );
}

export default App;
