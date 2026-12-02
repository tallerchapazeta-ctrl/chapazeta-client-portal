import { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex">
      {/* Left side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-chapa-blue relative overflow-hidden items-center justify-center">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>
        <div className="relative z-10 text-center text-white px-12">
          <div className="w-20 h-20 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-8 backdrop-blur-sm">
            <span className="text-3xl font-bold">CZ</span>
          </div>
          <h1 className="text-4xl font-bold mb-4">CHAPA ZETA</h1>
          <p className="text-xl text-blue-100 mb-8">Portal de Clientes</p>
          <div className="space-y-4 text-left max-w-sm mx-auto">
            <div className="flex items-center gap-3 bg-white/10 rounded-xl p-4 backdrop-blur-sm">
              <div className="w-10 h-10 bg-chapa-yellow rounded-lg flex items-center justify-center shrink-0">
                <span className="text-chapa-dark font-bold">1</span>
              </div>
              <div>
                <p className="font-semibold">Seguimiento en tiempo real</p>
                <p className="text-sm text-blue-200">Conocé el estado de tu vehículo 24/7</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-white/10 rounded-xl p-4 backdrop-blur-sm">
              <div className="w-10 h-10 bg-chapa-yellow rounded-lg flex items-center justify-center shrink-0">
                <span className="text-chapa-dark font-bold">2</span>
              </div>
              <div>
                <p className="font-semibold">Presupuestos online</p>
                <p className="text-sm text-blue-200">Aprobá o rechazá desde tu celular</p>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-white/10 rounded-xl p-4 backdrop-blur-sm">
              <div className="w-10 h-10 bg-chapa-yellow rounded-lg flex items-center justify-center shrink-0">
                <span className="text-chapa-dark font-bold">3</span>
              </div>
              <div>
                <p className="font-semibold">Historial completo</p>
                <p className="text-sm text-blue-200">Todas tus reparaciones en un solo lugar</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right side - Form */}
      <div className="flex-1 flex items-center justify-center bg-gray-50 p-8">
        <div className="w-full max-w-md">
          {children}
        </div>
      </div>
    </div>
  );
}
