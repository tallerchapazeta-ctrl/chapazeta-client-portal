"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Car,
  Shield,
  Calendar,
  User,
  CheckCircle2,
  Circle,
  Loader2,
  Clock,
  MessageSquare,
  FileText,
  Image,
} from "lucide-react";
import { mockSiniestros, mockPresupuestos } from "@/lib/data";
import { formatDate, getEstadoColor, getEstadoLabel } from "@/lib/utils";

export default function SiniestroDetailPage() {
  const params = useParams();
  const siniestro = mockSiniestros.find((s) => s.id === params.id);
  const presupuesto = mockPresupuestos.find((p) => p.id === siniestro?.presupuestoId);

  if (!siniestro) {
    return (
      <div className="card-portal text-center py-16">
        <p className="text-gray-500">Siniestro no encontrado</p>
        <Link href="/siniestros" className="btn-primary mt-4 inline-flex">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Volver a siniestros
        </Link>
      </div>
    );
  }

  const etapaActualIndex = siniestro.etapas.findIndex((e) => e.estado === "en_curso");
  const currentIndex = etapaActualIndex !== -1 ? etapaActualIndex : siniestro.etapas.filter((e) => e.estado === "completado").length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <Link
            href="/siniestros"
            className="inline-flex items-center text-sm text-gray-500 hover:text-chapa-blue mb-2 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            Volver a siniestros
          </Link>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-chapa-dark">{siniestro.numero}</h1>
            <span className={`badge ${getEstadoColor(siniestro.estado)}`}>
              {getEstadoLabel(siniestro.estado)}
            </span>
          </div>
        </div>
        {presupuesto && (
          <Link href={`/presupuestos/${presupuesto.id}`} className="btn-secondary text-sm">
            <FileText className="w-4 h-4 mr-2" />
            Ver presupuesto
          </Link>
        )}
      </div>

      {/* Info cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card-portal p-4">
          <div className="flex items-center gap-3">
            <Car className="w-5 h-5 text-chapa-blue" />
            <div>
              <p className="text-xs text-gray-500">Vehículo</p>
              <p className="font-semibold text-sm text-chapa-dark">{siniestro.vehiculoPatente}</p>
            </div>
          </div>
        </div>
        <div className="card-portal p-4">
          <div className="flex items-center gap-3">
            <Shield className="w-5 h-5 text-chapa-blue" />
            <div>
              <p className="text-xs text-gray-500">Aseguradora</p>
              <p className="font-semibold text-sm text-chapa-dark">{siniestro.aseguradora}</p>
            </div>
          </div>
        </div>
        <div className="card-portal p-4">
          <div className="flex items-center gap-3">
            <Calendar className="w-5 h-5 text-chapa-blue" />
            <div>
              <p className="text-xs text-gray-500">Fecha del siniestro</p>
              <p className="font-semibold text-sm text-chapa-dark">{formatDate(siniestro.fecha)}</p>
            </div>
          </div>
        </div>
        <div className="card-portal p-4">
          <div className="flex items-center gap-3">
            <FileText className="w-5 h-5 text-chapa-blue" />
            <div>
              <p className="text-xs text-gray-500">Póliza</p>
              <p className="font-semibold text-sm text-chapa-dark">{siniestro.numeroPoliza}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Timeline */}
        <div className="lg:col-span-2">
          <div className="card-portal">
            <h2 className="text-lg font-bold text-chapa-dark mb-6">Seguimiento del siniestro</h2>

            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gray-200" />

              <div className="space-y-0">
                {siniestro.etapas.map((etapa, index) => {
                  const isCompleted = etapa.estado === "completado";
                  const isCurrent = etapa.estado === "en_curso";
                  const isPending = etapa.estado === "pendiente";

                  return (
                    <div key={etapa.id} className="relative flex gap-6 pb-8 last:pb-0">
                      {/* Node */}
                      <div className="relative z-10 shrink-0">
                        <div
                          className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all ${
                            isCompleted
                              ? "bg-green-500 border-green-500 text-white"
                              : isCurrent
                              ? "bg-chapa-blue border-chapa-blue text-white shadow-lg shadow-blue-200"
                              : "bg-white border-gray-300 text-gray-400"
                          }`}
                        >
                          {isCompleted ? (
                            <CheckCircle2 className="w-6 h-6" />
                          ) : isCurrent ? (
                            <Loader2 className="w-6 h-6 animate-spin" />
                          ) : (
                            <Circle className="w-6 h-6" />
                          )}
                        </div>
                      </div>

                      {/* Content */}
                      <div className="flex-1 pt-1">
                        <div className="flex items-center gap-3 mb-1">
                          <h3
                            className={`font-bold ${
                              isPending ? "text-gray-400" : "text-chapa-dark"
                            }`}
                          >
                            {etapa.nombre}
                          </h3>
                          <span
                            className={`badge ${
                              isCompleted
                                ? "bg-green-100 text-green-700"
                                : isCurrent
                                ? "bg-blue-100 text-blue-700"
                                : "bg-gray-100 text-gray-500"
                            }`}
                          >
                            {getEstadoLabel(etapa.estado)}
                          </span>
                        </div>

                        <p
                          className={`text-sm mb-2 ${
                            isPending ? "text-gray-400" : "text-gray-600"
                          }`}
                        >
                          {etapa.descripcion}
                        </p>

                        {(isCompleted || isCurrent) && (
                          <div className="space-y-2">
                            {etapa.fechaInicio && (
                              <div className="flex items-center gap-2 text-xs text-gray-500">
                                <Calendar className="w-3.5 h-3.5" />
                                <span>
                                  {isCompleted
                                    ? `Del ${formatDate(etapa.fechaInicio)} al ${formatDate(etapa.fechaFin || "")}`
                                    : `Iniciado el ${formatDate(etapa.fechaInicio)}`}
                                </span>
                              </div>
                            )}
                            {etapa.responsable && etapa.responsable !== "Pendiente" && (
                              <div className="flex items-center gap-2 text-xs text-gray-500">
                                <User className="w-3.5 h-3.5" />
                                <span>Responsable: {etapa.responsable}</span>
                              </div>
                            )}
                            {etapa.notas && (
                              <div className="flex items-start gap-2 text-xs text-gray-500 mt-2">
                                <MessageSquare className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                                <span className="italic">{etapa.notas}</span>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Descripción */}
          <div className="card-portal">
            <h3 className="font-bold text-chapa-dark mb-3">Descripción del siniestro</h3>
            <p className="text-sm text-gray-600 leading-relaxed">{siniestro.descripcion}</p>
          </div>

          {/* Fotos */}
          <div className="card-portal">
            <h3 className="font-bold text-chapa-dark mb-3">Fotos del siniestro</h3>
            <div className="grid grid-cols-2 gap-3">
              {siniestro.fotos.map((foto, i) => (
                <div
                  key={i}
                  className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center cursor-pointer hover:bg-gray-200 transition-colors"
                >
                  <Image className="w-8 h-8 text-gray-400" />
                </div>
              ))}
            </div>
            <p className="text-xs text-gray-400 mt-3">Click para ampliar</p>
          </div>

          {/* Presupuesto resumen */}
          {presupuesto && (
            <div className="card-portal">
              <h3 className="font-bold text-chapa-dark mb-3">Presupuesto asociado</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Número</span>
                  <span className="font-medium">{presupuesto.numero}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Estado</span>
                  <span className={`badge ${getEstadoColor(presupuesto.estado)}`}>
                    {getEstadoLabel(presupuesto.estado)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Total</span>
                  <span className="font-bold text-chapa-dark">{presupuesto.total.toLocaleString("es-AR", { style: "currency", currency: "ARS" })}</span>
                </div>
              </div>
              <Link
                href={`/presupuestos/${presupuesto.id}`}
                className="btn-primary w-full mt-4 text-sm"
              >
                Ver presupuesto completo
              </Link>
            </div>
          )}

          {/* Tiempo estimado */}
          <div className="card-portal bg-chapa-blue text-white">
            <div className="flex items-center gap-3 mb-3">
              <Clock className="w-5 h-5 text-chapa-yellow" />
              <h3 className="font-bold">Tiempo estimado</h3>
            </div>
            <p className="text-blue-100 text-sm">
              Basado en el progreso actual, estimamos que tu vehículo estará listo para entrega en aproximadamente{" "}
              <span className="font-bold text-white">5 días hábiles</span>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
