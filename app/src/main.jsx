import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import SiteRoot from "./SiteRoot";
const root=document.getElementById("root");
const tree=<SiteRoot Router={BrowserRouter}/>;
if(root.dataset.prerendered==="true") hydrateRoot(root,tree);
else createRoot(root).render(tree);
