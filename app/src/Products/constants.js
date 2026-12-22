import crmBot from "../assets/crm_bot.webp";
import webBot from "../assets/web_bot.webp";
import ortdeskBot from "../assets/ortdesk-bot.webp";

import {
  MessageCircle,
  Globe,
  Users,
  GitMerge,
  LifeBuoy,
  Package,
  Activity,
  Radio,
  BarChart3,
  ShieldCheck,
} from "lucide-react";

export const PRODUCTS = [
  {
    key: "ortcrm",
    eyebrow: "ORTCRM",
    title: "Gestiona tus clientes y ventas en un solo lugar",
    description:
      "Centraliza contactos y el seguimiento comercial.",
    image: crmBot, width: 1100, height: 594, service: "Aplicaciones a la Medida",
    features: [
      { label: "Gestión clientes", Icon: Users },
      { label: "Embudo de ventas", Icon: GitMerge },
      { label: "Reportes y métricas", Icon: BarChart3 },
    ],
  },

  {
    key: "ortweb",
    eyebrow: "ORTWEB",
    title: "Sitios web que impulsan tu negocio",
    description:
      "Diseñamos páginas rápidas y adaptadas a todos los dispositivos.",
    image: webBot, width: 1100, height: 555, service: "Desarrollo Web",
    features: [
      { label: "Diseño responsive", Icon: Globe },
      { label: "Rápido y seguro", Icon: ShieldCheck },
      { label: "Optimizado SEO", Icon: BarChart3 },
    ],
  },
  {
    key: "ortdesk",
    eyebrow: "ORTDESK AI",
    title: "Asistente inteligente para WhatsApp y Web",
    description:
      "Automatiza consultas con asistentes inteligentes adaptados a tu negocio.",
    image: ortdeskBot, width: 1100, height: 538, service: "Asistentes con IA",
    features: [
      { label: "Atención 24/7", Icon: MessageCircle },
      { label: "Respuestas automáticas", Icon: ShieldCheck },
      { label: "Captura leads", Icon: Users },
    ],
  },
];
