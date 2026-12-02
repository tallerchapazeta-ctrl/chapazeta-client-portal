"use client";

import Link from "next/link";
import { AlertTriangle, ChevronRight, Filter } from "lucide-react";
import { mockSiniestros } from "@/lib/data";
import { formatDate, getEstadoColor, getEstadoLabel } from "@/lib/utils";

export default function SiniestrosPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-chapa-dark">Siniestros</h1>
          <p className="text-gray-500 mt-1">Seguimiento de todos tus siniestros</p>
        </div>
        <button className="btn-secondary">
          <Filter className="w-4 h-4 mr-2" />
          Filtrar
        </button>
      </div>

      <div className="space-y-4">
        {mockSiniestros.map((siniestro) => {
          const etapaActual = siniestro.etapas.find((e) => e.estado === "en_curso") ||
            siniestro.etapas.slice().reverse().find((e) => e.estado === "completado");
          const progreso = Math.round(
            (siniestro.etapas.filter((e) => e.estado === "completado").length / siniestro.etapas.length) * 100
          );

          return (
            <div key={siniestro.id} className="card-portal hover:shadow-md transition-shadow">
              <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                {/* Info */}
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-bold text-chapa-dark text-lg">{siniestro.numero}</h3>
                    <span className={`badge ${getEstadoColor(siniestro.estado)}`}>
                      {getEstadoLabel(siniestro.estado)}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm mb-2">{siniestro.descripcion}</p>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                    <span>Vehículo: <span className="font-medium text-chapa-dark">{siniestro.vehiculoInfo}</span></span>
                    <span>Aseguradora: <span className="font-medium text-chapa-dark">{siniestro.aseguradora}</span></span>
                    <span>Fecha: <span className="font-medium text-chapa-dark">{formatDate(siniestro.fecha)}</span></span>
                  </div>
                </div>

                {/* Progress */}
                <div className="lg:w-48">
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-gray-500">Progreso</span>
                    <span className="font-semibold text-chapa-dark">{progreso}%</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-chapa-blue rounded-full transition-all duration-500"
                      style={{ width: `${progreso}%` }}
                    />
                  </div>
                  {etapaActual && (
                    <p className="text-xs text-gray-500 mt-1">
                      Etapa actual: <span className="font-medium">{etapaActual.nombre}</span>
                    </p>
                  )}
                </div>

                {/* Action */}
                <Link
                  href={`/siniestros/${siniestro.id}`}
                  className="btn-primary whitespace-nowrap"
                >
                  Ver detalle
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {mockSiniestros.length === 0 && (
        <div className="card-portal text-center py-16">
          <AlertTriangle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-gray-500 mb-2">No tenés siniestros registrados</h3>
          <p className="text-gray-400">Cuando tengas un siniestro, aparecerá acá.</p>
        </div>
      )}
    </div>
  );
}
