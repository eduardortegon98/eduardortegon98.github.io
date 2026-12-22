import { StaticRouter } from "react-router-dom";
import { renderToString } from "react-dom/server";
import SiteRoot from "./SiteRoot";
export function render(path) {
  return renderToString(<SiteRoot Router={StaticRouter} routerProps={{location:path}}/>);
}
