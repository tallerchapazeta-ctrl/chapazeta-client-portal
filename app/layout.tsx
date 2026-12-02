import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/hooks/useAuth";

export const metadata: Metadata = {
  title: {
    default: "Portal de Clientes | CHAPA ZETA",
    template: "%s | Portal CHAPA ZETA",
  },
  description: "Accedé al estado de tu vehículo, siniestros y presupuestos en tiempo real.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es-AR">
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
