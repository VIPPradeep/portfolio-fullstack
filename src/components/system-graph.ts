export type Node3D = {
  id: string;
  label: string;
  caption: string;
  position: [number, number, number];
};

export const SYSTEM_NODES: Node3D[] = [
  { id: "frontend", label: "Next.js", caption: "Frontend", position: [0, 2.5, 0] },
  { id: "react", label: "React", caption: "Interface layer", position: [-2.1, 1.55, 0.9] },
  { id: "api", label: "REST APIs", caption: "API layer", position: [1.9, 1.1, -0.7] },
  { id: "flask", label: "Flask", caption: "Backend", position: [0.1, 0.15, 0.5] },
  { id: "workers", label: "Workers", caption: "Background jobs", position: [-2.35, -0.5, -0.6] },
  { id: "db", label: "PostgreSQL", caption: "Database", position: [1.25, -1.35, 0.95] },
  { id: "webhooks", label: "Webhooks", caption: "Event ingress", position: [2.5, -0.2, 0.4] },
  { id: "realtime", label: "Realtime", caption: "WebSockets", position: [-1.15, -1.85, 0.7] },
  { id: "whatsapp", label: "WhatsApp API", caption: "Integrations", position: [0.6, -2.75, -0.5] },
];

export const SYSTEM_EDGES: [string, string][] = [
  ["react", "frontend"],
  ["frontend", "api"],
  ["frontend", "flask"],
  ["api", "flask"],
  ["flask", "db"],
  ["flask", "workers"],
  ["flask", "webhooks"],
  ["webhooks", "whatsapp"],
  ["workers", "whatsapp"],
  ["db", "realtime"],
  ["realtime", "frontend"],
  ["whatsapp", "realtime"],
];
