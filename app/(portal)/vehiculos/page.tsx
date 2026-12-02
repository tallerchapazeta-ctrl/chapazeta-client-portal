"use client";

import { Car, Calendar, Gauge, AlertTriangle, CheckCircle } from "lucide-react";
import { mockVehiculos, mockSiniestros } from "@/lib/data";
import { formatDate, getEstadoColor, getEstadoLabel } from "@/lib/utils";

export default function VehiculosPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-chapa-dark">Mis Vehículos</h1>
          <p className="text-gray-500 mt-1">Gestión de tu flota personal</p>
        </div>
        <button className="btn-primary">
          <Car className="w-4 h-4 mr-2" />
          Agregar vehículo
        </button>
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
        {mockVehiculos.map((vehiculo) => {
          const siniestroActivo = mockSiniestros.find(
            (s) => s.vehiculoId === vehiculo.id && s.estado !== "cerrado" && s.estado !== "entregado"
          );

          return (
            <div key={vehiculo.id} className="card-portal hover:shadow-md transition-shadow">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-chapa-blue/10 rounded-xl flex items-center justify-center">
                    <Car className="w-6 h-6 text-chapa-blue" />
                  </div>
                  <div>
                    <h3 className="font-bold text-chapa-dark">
                      {vehiculo.marca} {vehiculo.modelo}
                    </h3>
                    <p className="text-sm text-gray-500">{vehiculo.anio} · {vehiculo.color}</p>
                  </div>
                </div>
                <span className={`badge ${getEstadoColor(vehiculo.estado)}`}>
                  {getEstadoLabel(vehiculo.estado)}
                </span>
              </div>

              {/* Details */}
              <div className="space-y-3 mb-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500 flex items-center gap-2">
                    <Car className="w-4 h-4" /> Patente
                  </span>
                  <span className="font-medium text-chapa-dark">{vehiculo.patente}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500 flex items-center gap-2">
                    <Gauge className="w-4 h-4" /> Kilometraje
                  </span>
                  <span className="font-medium text-chapa-dark">{vehiculo.kilometraje.toLocaleString("es-AR")} km</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500 flex items-center gap-2">
                    <Calendar className="w-4 h-4" /> Última revisión
                  </span>
                  <span className="font-medium text-chapa-dark">
                    {vehiculo.ultimaRevision ? formatDate(vehiculo.ultimaRevision) : "N/A"}
                  </span>
                </div>
                {vehiculo.vin && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">VIN</span>
                    <span className="font-medium text-chapa-dark text-xs">{vehiculo.vin}</span>
                  </div>
                )}
              </div>

              {/* Siniestro status */}
              {siniestroActivo ? (
                <div className="bg-orange-50 border border-orange-100 rounded-lg p-3 mb-4">
                  <div className="flex items-center gap-2 mb-1">
                    <AlertTriangle className="w-4 h-4 text-orange-600" />
                    <span className="text-sm font-medium text-orange-800">Siniestro activo</span>
                  </div>
                  <p className="text-xs text-orange-700">{siniestroActivo.numero}</p>
                  <p className="text-xs text-orange-600 mt-1">
                    Estado: {getEstadoLabel(siniestroActivo.estado)}
                  </p>
                </div>
              ) : (
                <div className="bg-green-50 border border-green-100 rounded-lg p-3 mb-4">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-sm font-medium text-green-800">Sin siniestros activos</span>
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-2">
                <button className="btn-secondary flex-1 text-sm py-2">Ver historial</button>
                <button className="btn-primary flex-1 text-sm py-2">Solicitar turno</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
