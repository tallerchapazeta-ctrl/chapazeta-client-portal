"use client";

import Link from "next/link";
import { useState } from "react";
import {
  FileText,
  CheckCircle,
  XCircle,
  Clock,
  ChevronRight,
  Download,
  Eye,
} from "lucide-react";
import { mockPresupuestos } from "@/lib/data";
import { formatDate, formatCurrency, getEstadoColor, getEstadoLabel } from "@/lib/utils";

export default function PresupuestosPage() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-chapa-dark">Presupuestos</h1>
        <p className="text-gray-500 mt-1">Gestión de presupuestos y aprobaciones</p>
      </div>

      <div className="space-y-4">
        {mockPresupuestos.map((presupuesto) => {
          const isExpanded = expandedId === presupuesto.id;
          const isPendiente = presupuesto.estado === "pendiente";

          return (
            <div
              key={presupuesto.id}
              className={`card-portal transition-all ${isPendiente ? "border-l-4 border-l-chapa-yellow" : ""}`}
            >
              {/* Header */}
              <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <FileText className="w-5 h-5 text-chapa-blue" />
                    <h3 className="font-bold text-chapa-dark">{presupuesto.numero}</h3>
                    <span className={`badge ${getEstadoColor(presupuesto.estado)}`}>
                      {getEstadoLabel(presupuesto.estado)}
                    </span>
                    {isPendiente && (
                      <span className="badge bg-red-100 text-red-700">
                        <Clock className="w-3 h-3 mr-1" />
                        Vence {formatDate(presupuesto.fechaVencimiento)}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                    <span>Vehículo: <span className="font-medium text-chapa-dark">{presupuesto.vehiculoPatente}</span></span>
                    <span>Emisión: <span className="font-medium text-chapa-dark">{formatDate(presupuesto.fechaEmision)}</span></span>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-2xl font-bold text-chapa-dark">
                      {formatCurrency(presupuesto.total)}
                    </p>
                    <p className="text-xs text-gray-500">{presupuesto.items.length} ítems</p>
                  </div>
                  <button
                    onClick={() => setExpandedId(isExpanded ? null : presupuesto.id)}
                    className="btn-secondary text-sm py-2"
                  >
                    <Eye className="w-4 h-4 mr-1" />
                    {isExpanded ? "Ocultar" : "Detalle"}
                  </button>
                </div>
              </div>

              {/* Expanded detail */}
              {isExpanded && (
                <div className="mt-6 pt-6 border-t border-gray-100">
                  <h4 className="font-semibold text-chapa-dark mb-4">Detalle del presupuesto</h4>

                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-gray-200">
                          <th className="text-left py-2 px-3 font-semibold text-gray-700">Concepto</th>
                          <th className="text-center py-2 px-3 font-semibold text-gray-700">Cant.</th>
                          <th className="text-right py-2 px-3 font-semibold text-gray-700">Precio unit.</th>
                          <th className="text-right py-2 px-3 font-semibold text-gray-700">Subtotal</th>
                        </tr>
                      </thead>
                      <tbody>
                        {presupuesto.items.map((item) => (
                          <tr key={item.id} className="border-b border-gray-50 last:border-0">
                            <td className="py-3 px-3 text-chapa-dark">{item.concepto}</td>
                            <td className="py-3 px-3 text-center text-gray-600">{item.cantidad}</td>
                            <td className="py-3 px-3 text-right text-gray-600">
                              {formatCurrency(item.precioUnitario)}
                            </td>
                            <td className="py-3 px-3 text-right font-medium text-chapa-dark">
                              {formatCurrency(item.subtotal)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Totals */}
                  <div className="mt-4 space-y-2 border-t border-gray-100 pt-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Mano de obra</span>
                      <span className="font-medium">{formatCurrency(presupuesto.totalManoObra)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Repuestos y materiales</span>
                      <span className="font-medium">{formatCurrency(presupuesto.totalRepuestos)}</span>
                    </div>
                    <div className="flex justify-between text-lg font-bold text-chapa-dark border-t border-gray-100 pt-2">
                      <span>Total</span>
                      <span>{formatCurrency(presupuesto.total)}</span>
                    </div>
                  </div>

                  {presupuesto.notas && (
                    <div className="mt-4 p-3 bg-yellow-50 border border-yellow-100 rounded-lg text-sm text-yellow-800">
                      <strong>Notas:</strong> {presupuesto.notas}
                    </div>
                  )}

                  {/* Actions */}
                  {isPendiente && (
                    <div className="flex gap-3 mt-6">
                      <button className="btn-primary flex-1">
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Aprobar presupuesto
                      </button>
                      <button className="btn-danger flex-1">
                        <XCircle className="w-4 h-4 mr-2" />
                        Rechazar
                      </button>
                    </div>
                  )}

                  <div className="flex gap-3 mt-4">
                    <button className="btn-secondary text-sm">
                      <Download className="w-4 h-4 mr-2" />
                      Descargar PDF
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
