# Recuperación SEO, rendimiento y conversión

## Validación
`npm ci`, `npm run build`, `node --test scripts/site-output.test.mjs scripts/check-pages-config.test.mjs chat-worker/policy.test.mjs`.

- El build genera HTML de React para nueve páginas públicas con contenido visible, títulos, descripción, canonical, Open Graph, sitemap y robots. La app hidrata el HTML y conserva React Router.
- Los archivos index.html específicos por ruta permiten acceso directo en hosting estático. Las rutas privadas se generan como shells sin datos, con noindex; los 404 reales no se anuncian como indexables.
- Las imágenes WebP nuevas preservan los originales; el hero carga eager con fetchPriority high y dimensiones. Las imágenes del catálogo tienen dimensiones y lazy loading. Supabase y el chat se cargan por separado del primer render.
- La oferta incluye web desde USD 400, automatización/IA y marca blanca. No se inventan resultados ni testimonios. Si la consulta de feedback falla, se oculta esa sección.
- Email corporativo: marketing@solucionesortegon.com. Se retiraron redes sin URL verificada.

## Publicación / Cloudflare Pages
El workflow GitHub Pages publica únicamente main. Validar el PR antes de integrar.
Para Cloudflare Pages: importar el repositorio, directorio raíz app, comando npm run build, salida dist. Configurar las variables VITE existentes de GitHub en Cloudflare. Probar URL de preview, rutas, auth y formularios; cambiar DNS únicamente tras verificar SSL, correo (MX/DKIM/SPF) y rollback. Conservar GitHub Pages hasta completar el cambio.
public/_headers habilita caché larga de archivos con hash y cabeceras de seguridad en Cloudflare Pages; GitHub Pages no aplica ese archivo. Una CSP estricta requiere inventario de orígenes reales de Supabase, Worker, Turnstile y GA4 y pruebas report-only antes de aplicarla.

## Servicios externos
- GA4: configurar un ID de medición G-... en la variable GitHub Actions VITE_GA_MEASUREMENT_ID (ver ANALYTICS.md). Validar page_view y generate_lead en Realtime únicamente tras consentimiento. No instalar Meta Pixel sin confirmación.
- Google Search Console: verificar el dominio y enviar https://solucionesortegon.com/sitemap.xml. Inspeccionar las URL; no implica posicionamiento inmediato.
- Supabase: comprobar publicación y permisos de los RPC list_approved_feedback, submit_contact y submit_quote (schema.sql). Nunca habilitar lectura de datos privados al rol anon. Revisar el estado del proyecto si hay errores de red.
- Crear redes empresariales verificadas cuando se disponga de sus URLs. Añadir fotografía del fundador autorizada y evidencias/resultados de proyectos cuando estén disponibles. No publicar datos de clientes ni métricas sin confirmación.
- Perfil de empresa de Google solo si el negocio cumple requisitos de elegibilidad.
- Repetir PageSpeed Insights en producción; la prueba local no equivale a la puntuación de PSI.
