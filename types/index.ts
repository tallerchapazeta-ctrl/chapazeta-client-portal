export interface User {
  id: string;
  email: string;
  nombre: string;
  apellido: string;
  telefono: string;
  tipo: 'particular' | 'flota';
  empresa?: string;
  avatar?: string;
}

export interface Vehiculo {
  id: string;
  patente: string;
  marca: string;
  modelo: string;
  anio: number;
  color: string;
  vin?: string;
  kilometraje: number;
  foto?: string;
  estado: 'activo' | 'en_reparacion' | 'de_baja';
  ultimaRevision?: string;
}

export interface EtapaSiniestro {
  id: string;
  nombre: string;
  descripcion: string;
  estado: 'completado' | 'en_curso' | 'pendiente';
  fechaInicio?: string;
  fechaFin?: string;
  responsable?: string;
  notas?: string;
}

export interface Siniestro {
  id: string;
  numero: string;
  vehiculoId: string;
  vehiculoPatente: string;
  vehiculoInfo: string;
  fecha: string;
  descripcion: string;
  aseguradora: string;
  numeroPoliza: string;
  estado: 'en_proceso' | 'peritaje' | 'reparacion' | 'control_calidad' | 'entregado' | 'cerrado';
  etapas: EtapaSiniestro[];
  fotos: string[];
  presupuestoId?: string;
}

export interface ItemPresupuesto {
  id: string;
  concepto: string;
  cantidad: number;
  precioUnitario: number;
  subtotal: number;
}

export interface Presupuesto {
  id: string;
  numero: string;
  siniestroId: string;
  vehiculoPatente: string;
  fechaEmision: string;
  fechaVencimiento: string;
  estado: 'pendiente' | 'aprobado' | 'rechazado' | 'vencido';
  items: ItemPresupuesto[];
  totalManoObra: number;
  totalRepuestos: number;
  total: number;
  notas?: string;
}

export interface Notificacion {
  id: string;
  tipo: 'siniestro' | 'presupuesto' | 'turno' | 'sistema';
  titulo: string;
  mensaje: string;
  fecha: string;
  leida: boolean;
  link?: string;
}
