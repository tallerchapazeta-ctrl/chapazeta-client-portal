"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Eye, EyeOff, User, Mail, Lock, Phone, Building2, Loader2, ArrowRight } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

const registerSchema = z.object({
  nombre: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  apellido: z.string().min(2, "El apellido debe tener al menos 2 caracteres"),
  email: z.string().email("Ingresá un email válido"),
  telefono: z.string().min(8, "Ingresá un teléfono válido"),
  tipo: z.enum(["particular", "flota"]),
  empresa: z.string().optional(),
  password: z.string().min(6, "La contraseña debe tener al menos 6 caracteres"),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Las contraseñas no coinciden",
  path: ["confirmPassword"],
});

type RegisterFormData = z.infer<typeof registerSchema>;

export default function RegistroPage() {
  const router = useRouter();
  const { register: registerUser } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: { tipo: "particular" },
  });

  const tipo = watch("tipo");

  const onSubmit = async (data: RegisterFormData) => {
    setError("");
    setIsLoading(true);
    const success = await registerUser({
      nombre: data.nombre,
      apellido: data.apellido,
      email: data.email,
      telefono: data.telefono,
      tipo: data.tipo,
      empresa: data.empresa,
      password: data.password,
    });
    setIsLoading(false);
    if (success) {
      router.push("/dashboard");
    } else {
      setError("Error al registrar. Intentá de nuevo.");
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-chapa-dark mb-2">Crear cuenta</h2>
        <p className="text-gray-500">Registrate para acceder al portal de clientes</p>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nombre</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input {...register("nombre")} type="text" placeholder="Juan" className="input-field pl-9 text-sm py-2.5" />
            </div>
            {errors.nombre && <p className="mt-1 text-xs text-red-600">{errors.nombre.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Apellido</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input {...register("apellido")} type="text" placeholder="Pérez" className="input-field pl-9 text-sm py-2.5" />
            </div>
            {errors.apellido && <p className="mt-1 text-xs text-red-600">{errors.apellido.message}</p>}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input {...register("email")} type="email" placeholder="juan@email.com" className="input-field pl-9 text-sm py-2.5" />
          </div>
          {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Teléfono</label>
          <div className="relative">
            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input {...register("telefono")} type="tel" placeholder="11 1234-5678" className="input-field pl-9 text-sm py-2.5" />
          </div>
          {errors.telefono && <p className="mt-1 text-xs text-red-600">{errors.telefono.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Tipo de cuenta</label>
          <div className="grid grid-cols-2 gap-3">
            <label className={`flex items-center gap-2 p-3 rounded-lg border cursor-pointer transition-all ${tipo === "particular" ? "border-chapa-blue bg-blue-50" : "border-gray-200 hover:border-gray-300"}`}>
              <input type="radio" value="particular" {...register("tipo")} className="text-chapa-blue" />
              <span className="text-sm font-medium">Particular</span>
            </label>
            <label className={`flex items-center gap-2 p-3 rounded-lg border cursor-pointer transition-all ${tipo === "flota" ? "border-chapa-blue bg-blue-50" : "border-gray-200 hover:border-gray-300"}`}>
              <input type="radio" value="flota" {...register("tipo")} className="text-chapa-blue" />
              <span className="text-sm font-medium">Empresa / Flota</span>
            </label>
          </div>
        </div>

        {tipo === "flota" && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nombre de la empresa</label>
            <div className="relative">
              <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input {...register("empresa")} type="text" placeholder="Transportes del Sur SA" className="input-field pl-9 text-sm py-2.5" />
            </div>
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Contraseña</label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input {...register("password")} type={showPassword ? "text" : "password"} placeholder="••••••••" className="input-field pl-9 pr-10 text-sm py-2.5" />
            <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          {errors.password && <p className="mt-1 text-xs text-red-600">{errors.password.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Confirmar contraseña</label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input {...register("confirmPassword")} type={showPassword ? "text" : "password"} placeholder="••••••••" className="input-field pl-9 text-sm py-2.5" />
          </div>
          {errors.confirmPassword && <p className="mt-1 text-xs text-red-600">{errors.confirmPassword.message}</p>}
        </div>

        <button type="submit" disabled={isLoading} className="btn-primary w-full mt-2">
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              Registrando...
            </>
          ) : (
            <>
              Crear cuenta
              <ArrowRight className="w-5 h-5 ml-2" />
            </>
          )}
        </button>
      </form>

      <div className="mt-6 text-center">
        <p className="text-gray-500 text-sm">
          ¿Ya tenés cuenta?{" "}
          <Link href="/login" className="text-chapa-blue font-semibold hover:underline">
            Ingresá acá
          </Link>
        </p>
      </div>
    </div>
  );
}
