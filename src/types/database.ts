export interface Afiliacion {
  afiliacion_id: number
  ci_beneficiaria: string
  empleador_id: number
  caja_id: number
  fecha_afiliacion: string
  nro_matricula: string | null
  tipo_subsidio: string
  estado: string
}

export interface CertificadoMedico {
  certificado_id: number
  afiliacion_id: number
  fecha_emision: string
  semana_gestacion: number | null
  fecha_probable_parto: string | null
  medico_responsable: string | null
  estado: string
}

export interface AsignacionMensual {
  asignacion_id: number
  afiliacion_id: number
  mes: number
  gestion: number
  monto_bs: number
  monto_productos: number | null
  monto_carnes: number | null
  estado: string
}

export interface EntregaAgencia {
  entrega_ag_id: number
  asignacion_id: number
  ci_beneficiaria: string
  fecha_entrega: string
  productos: string | null
  lote: string | null
  peso_kg: number | null
  punto_entrega: string | null
}

export interface EntregaSupermercado {
  entrega_super_id: number
  asignacion_id: number
  ci_beneficiaria: string
  supermercado_id: number
  fecha_retiro: string
  tipo_carne: string
  cantidad_kg: number | null
  monto_bs: number | null
}

export interface Empleador {
  empleador_id: number
  nit: string
  razon_social: string
  tipo: string
  nro_patronal: string | null
  municipio: string | null
}

export interface CajaSalud {
  caja_id: number
  nombre: string
  sigla: string
  tipo: string | null
  estado: string
}

export interface SupermercadoAutorizado {
  supermercado_id: number
  cadena: string
  sucursal: string
  municipio: string
  direccion: string | null
  estado: string
}

export type Database = {
  public: {
    Tables: {
      spl_afiliaciones: { Row: Afiliacion }
      spl_certificados_medicos: { Row: CertificadoMedico }
      spl_asignaciones_mensuales: { Row: AsignacionMensual }
      spl_entregas_agencia: { Row: EntregaAgencia }
      spl_entregas_supermercado: { Row: EntregaSupermercado }
      spl_empleadores: { Row: Empleador }
      spl_cajas_salud: { Row: CajaSalud }
      spl_supermercados_autorizados: { Row: SupermercadoAutorizado }
    }
  }
}
