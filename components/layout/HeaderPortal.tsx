"use client";

import { Bell, Search } from "lucide-react";
import { mockNotificaciones } from "@/lib/data";
import { useState } from "react";
import { formatRelativeTime } from "@/lib/utils";
import Link from "next/link";

export function HeaderPortal() {
  const [showNotifs, setShowNotifs] = useState(false);
  const notifsNoLeidas = mockNotificaciones.filter((n) => !n.leida);

  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 sticky top-0 z-30">
      <div className="flex items-center gap-4 flex-1">
        <div className="relative max-w-md w-full hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar..."
            className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-chapa-blue focus:border-transparent outline-none"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifs(!showNotifs)}
            className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <Bell className="w-5 h-5 text-gray-600" />
            {notifsNoLeidas.length > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {notifsNoLeidas.length}
              </span>
            )}
          </button>

          {showNotifs && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setShowNotifs(false)} />
              <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-xl shadow-lg border border-gray-200 z-50 overflow-hidden">
                <div className="p-3 border-b border-gray-100 flex items-center justify-between">
                  <h3 className="font-semibold text-sm">Notificaciones</h3>
                  <span className="text-xs text-gray-500">{notifsNoLeidas.length} sin leer</span>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {mockNotificaciones.map((notif) => (
                    <Link
                      key={notif.id}
                      href={notif.link || "#"}
                      onClick={() => setShowNotifs(false)}
                      className={`block p-3 hover:bg-gray-50 transition-colors border-b border-gray-50 last:border-0 ${
                        !notif.leida ? "bg-blue-50/50" : ""
                      }`}
                    >
                      <p className="text-sm font-medium text-chapa-dark">{notif.titulo}</p>
                      <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">{notif.mensaje}</p>
                      <p className="text-xs text-gray-400 mt-1">{formatRelativeTime(notif.fecha)}</p>
                    </Link>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
