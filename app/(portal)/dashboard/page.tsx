"use client";

import Link from "next/link";
import {
  Car,
  AlertTriangle,
  FileText,
  TrendingUp,
  Clock,
  ChevronRight,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { mockVehiculos, mockSiniestros, mockPresupuestos, mockNotificaciones } from "@/lib/data";
import { formatDate, formatCurrency, getEstadoColor, getEstadoLabel } from "@/lib/utils";

export default function DashboardPage() {
  const { user } = useAuth();

  const vehiculosActivos = mockVehiculos.filter((v) => v.estado !== "de_baja").length;
  const siniestrosActivos = mockSiniestros.filter(
    (s) => s.estado !== "cerrado" && s.estado !== "entregado"
  ).length;
  const presupuestosPendientes = mockPresupuestos.filter((p) => p.estado === "pendiente").length;
  const notificacionesNoLeidas = mockNotificaciones.filter((n) => !n.leida).length;

  const siniestroReciente = mockSiniestros.find((s) => s.estado === "reparacion");
  const presupuestoPendiente = mockPresupuestos.find((p) => p.estado === "pendiente");

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div>
        <h1 className="text-2xl font-bold text-chapa-dark">
          ¡Hola, {user?.nombre}! 👋
        </h1>
        <p className="text-gray-500 mt-1">
          Este es el resumen de tu cuenta. Tenés {notificacionesNoLeidas} notificación{notificacionesNoLeidas !== 1 ? "es" : ""} sin leer.
        </p>
      </div>

      {/* Stats cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card-portal">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Mis Vehículos</p>
              <p className="text-3xl font-bold text-chapa-dark mt-1">{vehiculosActivos}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <Car className="w-6 h-6 text-chapa-blue" />
            </div>
          </div>
          <Link href="/vehiculos" className="inline-flex items-center text-sm text-chapa-blue mt-4 hover:underline">
            Ver todos <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="card-portal">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Siniestros Activos</p>
              <p className="text-3xl font-bold text-chapa-dark mt-1">{siniestrosActivos}</p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-orange-600" />
            </div>
          </div>
          <Link href="/siniestros" className="inline-flex items-center text-sm text-chapa-blue mt-4 hover:underline">
            Ver seguimiento <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="card-portal">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Presupuestos Pendientes</p>
              <p className="text-3xl font-bold text-chapa-dark mt-1">{presupuestosPendientes}</p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center">
              <FileText className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
          <Link href="/presupuestos" className="inline-flex items-center text-sm text-chapa-blue mt-4 hover:underline">
            Revisar <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="card-portal">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Reparaciones Totales</p>
              <p className="text-3xl font-bold text-chapa-dark mt-1">12</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
          </div>
          <p className="text-sm text-gray-400 mt-4">Desde 2020</p>
        </div>
      </div>

      {/* Main content grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Siniestro en curso */}
        <div className="lg:col-span-2 space-y-6">
          {siniestroReciente && (
            <div className="card-portal">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-lg font-bold text-chapa-dark">Siniestro en curso</h2>
                  <p className="text-sm text-gray-500">{siniestroReciente.numero}</p>
                </div>
                <span className={`badge ${getEstadoColor(siniestroReciente.estado)}`}>
                  {getEstadoLabel(siniestroReciente.estado)}
                </span>
              </div>

              <div className="flex items-center gap-4 mb-6 p-4 bg-gray-50 rounded-xl">
                <div className="w-12 h-12 bg-chapa-blue/10 rounded-xl flex items-center justify-center">
                  <Car className="w-6 h-6 text-chapa-blue" />
                </div>
                <div>
                  <p className="font-semibold text-chapa-dark">{siniestroReciente.vehiculoInfo}</p>
                  <p className="text-sm text-gray-500">Patente: {siniestroReciente.vehiculoPatente}</p>
                </div>
              </div>

              {/* Timeline mini */}
              <div className="relative">
                <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200" />
                <div className="space-y-4">
                  {siniestroReciente.etapas.slice(0, 4).map((etapa, i) => (
                    <div key={etapa.id} className="relative flex items-start gap-4 pl-10">
                      <div
                        className={`absolute left-2.5 w-3 h-3 rounded-full border-2 ${
                          etapa.estado === "completado"
                            ? "bg-green-500 border-green-500"
                            : etapa.estado === "en_curso"
                            ? "bg-chapa-blue border-chapa-blue animate-pulse"
                            : "bg-white border-gray-300"
                        }`}
                      />
                      <div className="flex-1">
                        <p className="text-sm font-medium text-chapa-dark">{etapa.nombre}</p>
                        <p className="text-xs text-gray-500">
                          {etapa.estado === "completado"
                            ? `Completado el ${formatDate(etapa.fechaFin || "")}`
                            : etapa.estado === "en_curso"
                            ? "En curso"
                            : "Pendiente"}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <Link
                href={`/siniestros/${siniestroReciente.id}`}
                className="btn-primary w-full mt-6"
              >
                Ver seguimiento completo
                <ChevronRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
          )}

          {/* Presupuesto pendiente */}
          {presupuestoPendiente && (
            <div className="card-portal border-l-4 border-l-chapa-yellow">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <AlertCircle className="w-5 h-5 text-chapa-yellow" />
                    <h2 className="text-lg font-bold text-chapa-dark">Presupuesto pendiente de aprobación</h2>
                  </div>
                  <p className="text-gray-600 mb-4">
                    Tenés un presupuesto pendiente para el vehículo{" "}
                    <span className="font-semibold">{presupuestoPendiente.vehiculoPatente}</span>.
                    Vencimiento: {formatDate(presupuestoPendiente.fechaVencimiento)}.
                  </p>
                  <div className="flex items-center gap-4">
                    <span className="text-2xl font-bold text-chapa-dark">
                      {formatCurrency(presupuestoPendiente.total)}
                    </span>
                    <span className="badge bg-yellow-100 text-yellow-700">Pendiente</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <Link href={`/presupuestos/${presupuestoPendiente.id}`} className="btn-primary">
                  Ver presupuesto
                </Link>
                <Link href="/presupuestos" className="btn-secondary">
                  Ver todos
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar info */}
        <div className="space-y-6">
          {/* Notificaciones recientes */}
          <div className="card-portal">
            <h3 className="font-bold text-chapa-dark mb-4">Notificaciones recientes</h3>
            <div className="space-y-3">
              {mockNotificaciones.slice(0, 3).map((notif) => (
                <div
                  key={notif.id}
                  className={`p-3 rounded-lg text-sm ${
                    !notif.leida ? "bg-blue-50 border border-blue-100" : "bg-gray-50"
                  }`}
                >
                  <p className="font-medium text-chapa-dark">{notif.titulo}</p>
                  <p className="text-gray-500 text-xs mt-1">{notif.mensaje}</p>
                  <p className="text-gray-400 text-xs mt-1">{formatDate(notif.fecha)}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Próximos turnos */}
          <div className="card-portal">
            <h3 className="font-bold text-chapa-dark mb-4">Próximos turnos</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-10 h-10 bg-chapa-blue/10 rounded-lg flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-chapa-blue" />
                </div>
                <div>
                  <p className="text-sm font-medium text-chapa-dark">Service completo</p>
                  <p className="text-xs text-gray-500">Ford Ranger - 15/10/2026</p>
                </div>
              </div>
            </div>
          </div>

          {/* Vehículos rápido */}
          <div className="card-portal">
            <h3 className="font-bold text-chapa-dark mb-4">Mis vehículos</h3>
            <div className="space-y-3">
              {mockVehiculos.map((v) => (
                <div key={v.id} className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                    <Car className="w-4 h-4 text-gray-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-chapa-dark truncate">
                      {v.marca} {v.modelo}
                    </p>
                    <p className="text-xs text-gray-500">{v.patente}</p>
                  </div>
                  <span className={`w-2 h-2 rounded-full ${v.estado === "en_reparacion" ? "bg-yellow-500" : "bg-green-500"}`} />
                </div>
              ))}
            </div>
            <Link href="/vehiculos" className="text-sm text-chapa-blue hover:underline mt-4 inline-block">
              Gestionar vehículos
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
