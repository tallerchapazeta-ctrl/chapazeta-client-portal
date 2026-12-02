import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string | Date): string {
  return new Date(date).toLocaleDateString("es-AR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function formatDateShort(date: string | Date): string {
  return new Date(date).toLocaleDateString("es-AR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
  }).format(amount);
}

export function formatRelativeTime(date: string): string {
  const now = new Date();
  const then = new Date(date);
  const diffMs = now.getTime() - then.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return "ahora";
  if (diffMins < 60) return `hace ${diffMins} min`;
  if (diffHours < 24) return `hace ${diffHours} h`;
  if (diffDays < 7) return `hace ${diffDays} días`;
  return formatDateShort(date);
}

export function getEstadoColor(estado: string): string {
  const map: Record<string, string> = {
    activo: "bg-green-100 text-green-700",
    en_reparacion: "bg-yellow-100 text-yellow-700",
    de_baja: "bg-gray-100 text-gray-700",
    en_proceso: "bg-blue-100 text-blue-700",
    peritaje: "bg-purple-100 text-purple-700",
    reparacion: "bg-orange-100 text-orange-700",
    control_calidad: "bg-indigo-100 text-indigo-700",
    entregado: "bg-green-100 text-green-700",
    cerrado: "bg-gray-100 text-gray-700",
    pendiente: "bg-yellow-100 text-yellow-700",
    aprobado: "bg-green-100 text-green-700",
    rechazado: "bg-red-100 text-red-700",
    vencido: "bg-gray-100 text-gray-700",
    completado: "bg-green-100 text-green-700",
    en_curso: "bg-blue-100 text-blue-700",
  };
  return map[estado] || "bg-gray-100 text-gray-700";
}

export function getEstadoLabel(estado: string): string {
  const map: Record<string, string> = {
    en_proceso: "En proceso",
    peritaje: "Peritaje",
    reparacion: "En reparación",
    control_calidad: "Control de calidad",
    entregado: "Entregado",
    cerrado: "Cerrado",
    pendiente: "Pendiente",
    aprobado: "Aprobado",
    rechazado: "Rechazado",
    vencido: "Vencido",
    activo: "Activo",
    en_reparacion: "En reparación",
    de_baja: "De baja",
    completado: "Completado",
    en_curso: "En curso",
  };
  return map[estado] || estado;
}
