import { MotionConfig } from "framer-motion";
import { StrictMode } from "react";
import { LanguageProvider } from "./i18n/Language";
import { ThemeProvider } from "./context/ThemeContext.jsx";
import App from "./App.jsx";
import Analytics from "./components/Analytics";
import "./index.css";
import "./components/Motion.css";
import "./App.css";
import "./components/CompactActions.css";

export default function SiteRoot({Router,routerProps={}}) {
  return <StrictMode><Router {...routerProps}><ThemeProvider><LanguageProvider>
    <MotionConfig reducedMotion="user" transition={{duration:0.48,ease:[0.22,1,0.36,1]}}><App/><Analytics/></MotionConfig>
  </LanguageProvider></ThemeProvider></Router></StrictMode>
}
