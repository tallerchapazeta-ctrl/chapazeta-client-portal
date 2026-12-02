"use client";

import { useState } from "react";
import { User, Mail, Phone, Building2, Save, Loader2, CheckCircle } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useForm } from "react-hook-form";

interface ProfileFormData {
  nombre: string;
  apellido: string;
  email: string;
  telefono: string;
  empresa?: string;
}

export default function PerfilPage() {
  const { user } = useAuth();
  const [isSaving, setIsSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProfileFormData>({
    defaultValues: {
      nombre: user?.nombre || "",
      apellido: user?.apellido || "",
      email: user?.email || "",
      telefono: user?.telefono || "",
      empresa: user?.empresa || "",
    },
  });

  const onSubmit = async (data: ProfileFormData) => {
    setIsSaving(true);
    setSaved(false);
    // Simular guardado
    await new Promise((r) => setTimeout(r, 1000));
    console.log("Perfil actualizado:", data);
    setIsSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-chapa-dark">Mi Perfil</h1>
        <p className="text-gray-500 mt-1">Gestioná tus datos personales y preferencias</p>
      </div>

      {/* Avatar section */}
      <div className="card-portal">
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 bg-chapa-blue/10 rounded-full flex items-center justify-center">
            <User className="w-10 h-10 text-chapa-blue" />
          </div>
          <div>
            <h3 className="font-bold text-lg text-chapa-dark">
              {user?.nombre} {user?.apellido}
            </h3>
            <p className="text-gray-500">{user?.tipo === "flota" ? "Cliente Flota" : "Cliente Particular"}</p>
            <p className="text-sm text-gray-400">Miembro desde 2024</p>
          </div>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="card-portal space-y-5">
        <h3 className="font-bold text-chapa-dark">Datos personales</h3>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nombre</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input {...register("nombre")} className="input-field pl-9 text-sm" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Apellido</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input {...register("apellido")} className="input-field pl-9 text-sm" />
            </div>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input {...register("email")} type="email" className="input-field pl-9 text-sm" disabled />
          </div>
          <p className="text-xs text-gray-400 mt-1">El email no se puede modificar</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Teléfono</label>
          <div className="relative">
            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input {...register("telefono")} type="tel" className="input-field pl-9 text-sm" />
          </div>
        </div>

        {user?.tipo === "flota" && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Empresa</label>
            <div className="relative">
              <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input {...register("empresa")} className="input-field pl-9 text-sm" />
            </div>
          </div>
        )}

        <div className="flex items-center gap-3 pt-2">
          <button type="submit" disabled={isSaving} className="btn-primary">
            {isSaving ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Guardando...
              </>
            ) : saved ? (
              <>
                <CheckCircle className="w-4 h-4 mr-2" />
                Guardado
              </>
            ) : (
              <>
                <Save className="w-4 h-4 mr-2" />
                Guardar cambios
              </>
            )}
          </button>
          {saved && <span className="text-sm text-green-600">Cambios guardados correctamente</span>}
        </div>
      </form>

      {/* Preferences */}
      <div className="card-portal space-y-4">
        <h3 className="font-bold text-chapa-dark">Preferencias de notificación</h3>
        <div className="space-y-3">
          <label className="flex items-center justify-between p-3 bg-gray-50 rounded-lg cursor-pointer">
            <div>
              <p className="font-medium text-sm text-chapa-dark">Notificaciones por email</p>
              <p className="text-xs text-gray-500">Recibir actualizaciones de siniestros y presupuestos</p>
            </div>
            <input type="checkbox" defaultChecked className="w-5 h-5 text-chapa-blue rounded" />
          </label>
          <label className="flex items-center justify-between p-3 bg-gray-50 rounded-lg cursor-pointer">
            <div>
              <p className="font-medium text-sm text-chapa-dark">Notificaciones por WhatsApp</p>
              <p className="text-xs text-gray-500">Alertas rápidas al celular</p>
            </div>
            <input type="checkbox" defaultChecked className="w-5 h-5 text-chapa-blue rounded" />
          </label>
          <label className="flex items-center justify-between p-3 bg-gray-50 rounded-lg cursor-pointer">
            <div>
              <p className="font-medium text-sm text-chapa-dark">Newsletter mensual</p>
              <p className="text-xs text-gray-500">Consejos y novedades del taller</p>
            </div>
            <input type="checkbox" className="w-5 h-5 text-chapa-blue rounded" />
          </label>
        </div>
      </div>

      {/* Security */}
      <div className="card-portal space-y-4">
        <h3 className="font-bold text-chapa-dark">Seguridad</h3>
        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
          <div>
            <p className="font-medium text-sm text-chapa-dark">Cambiar contraseña</p>
            <p className="text-xs text-gray-500">Último cambio: hace 3 meses</p>
          </div>
          <button className="btn-secondary text-sm py-2">Cambiar</button>
        </div>
      </div>
    </div>
  );
}
