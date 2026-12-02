# CHAPA ZETA - Portal de Clientes (Etapa 2)

Aplicación web para clientes de CHAPA ZETA. Permite el seguimiento de vehículos, siniestros, presupuestos y gestión de turnos.

## 🚀 Tecnologías

- **Next.js 14** (App Router)
- **React 18** + TypeScript
- **TailwindCSS**
- **React Hook Form** + Zod
- **Lucide React** (iconos)
- **Recharts** (gráficos - preparado para Etapa 5)

## 📁 Estructura

```
chapazeta-client-portal/
├── app/
│   ├── layout.tsx              # Layout raíz con AuthProvider
│   ├── (auth)/                 # Grupo de rutas públicas
│   │   ├── layout.tsx          # Layout auth (split screen)
│   │   ├── login/page.tsx      # Login
│   │   └── registro/page.tsx   # Registro
│   └── (portal)/               # Grupo de rutas protegidas
│       ├── layout.tsx          # Layout portal (Sidebar + Header)
│       ├── dashboard/page.tsx  # Dashboard principal
│       ├── vehiculos/page.tsx  # Mis vehículos
│       ├── siniestros/         # Siniestros
│       │   ├── page.tsx        # Listado
│       │   └── [id]/page.tsx   # Detalle con timeline
│       ├── presupuestos/       # Presupuestos
│       └── perfil/page.tsx     # Mi perfil
├── components/
│   ├── layout/
│   │   ├── Sidebar.tsx         # Navegación lateral
│   │   └── HeaderPortal.tsx    # Header con notificaciones
│   └── ui/                     # Componentes UI
├── hooks/
│   └── useAuth.tsx             # Contexto de autenticación
├── lib/
│   ├── data.ts                 # Datos mock
│   └── utils.ts                # Utilidades
└── types/
    └── index.ts                # Tipos TypeScript
```

## 🛠️ Instalación

```bash
cd chapazeta-client-portal
npm install
npm run dev
# Abrir http://localhost:3001
```

## 🐳 Docker

```bash
docker-compose up --build -d
# Abrir http://localhost:3001
```

## 🔐 Autenticación

El sistema usa un contexto de React con localStorage para persistir la sesión.
En producción, conectar con la API NestJS:

- `POST /auth/login` → JWT access + refresh tokens
- `POST /auth/register` → Crear cuenta
- `GET /auth/me` → Perfil del usuario

**Credenciales de prueba:** cualquier email + contraseña de 6+ caracteres.

## 📄 Páginas

| Página | Ruta | Descripción |
|--------|------|-------------|
| **Login** | `/login` | Ingreso al portal |
| **Registro** | `/registro` | Crear cuenta (particular/flota) |
| **Dashboard** | `/dashboard` | Resumen: vehículos, siniestros, presupuestos, notificaciones |
| **Vehículos** | `/vehiculos` | Tarjetas con info de cada vehículo y estado de siniestro |
| **Siniestros** | `/siniestros` | Listado con barra de progreso |
| **Siniestro** | `/siniestros/[id]` | **Timeline visual** con etapas, notas, fotos, presupuesto |
| **Presupuestos** | `/presupuestos` | Tabla expandible con ítems, totales, aprobar/rechazar |
| **Perfil** | `/perfil` | Datos personales, preferencias, seguridad |

## ✅ Funcionalidades

- [x] Sistema de autenticación completo (login/registro/logout)
- [x] Layout con sidebar navegable y colapsable
- [x] Dashboard con estadísticas en tiempo real
- [x] Gestión de vehículos con estado de siniestro
- [x] **Timeline visual de siniestros** (etapas completadas/en curso/pendientes)
- [x] Presupuestos expandibles con tabla de ítems
- [x] Aprobación/rechazo de presupuestos
- [x] Notificaciones en dropdown
- [x] Perfil editable con preferencias
- [x] Protección de rutas (redirect si no autenticado)
- [x] Responsive design
- [x] Datos mock realistas para demo

## 🔮 Integración con Backend (Etapa 2+)

Reemplazar las llamadas mock en `useAuth.tsx` y `lib/data.ts` por:

```typescript
// useAuth.tsx
const login = async (email, password) => {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json();
  // Guardar tokens, setUser...
};
```

## 📞 Contacto

**CHAPA ZETA** - Portal de Clientes
- Web: https://chapazeta.com
- Soporte: soporte@chapazeta.com

---
Desarrollado para CHAPA ZETA - 2026
