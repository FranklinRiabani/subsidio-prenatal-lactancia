-- ============================================================
-- CREATE TABLES — Sistema SPL
-- Tipos: NVARCHAR en lugar de TEXT (TEXT es legacy deprecated)
-- Orden: catálogos → afiliaciones → transaccionales
-- Azure SQL Server
-- ============================================================

-- ============================================================
-- CATÁLOGOS (sin dependencias externas)
-- ============================================================

CREATE TABLE spl_empleadores (
  empleador_id  INT            IDENTITY(1,1) PRIMARY KEY,
  nit           NVARCHAR(50)   NOT NULL,
  razon_social  NVARCHAR(255)  NOT NULL,
  tipo          NVARCHAR(100)  NOT NULL,
  nro_patronal  NVARCHAR(50)   NULL,
  municipio     NVARCHAR(100)  NULL
);

CREATE TABLE spl_cajas_salud (
  caja_id  INT            IDENTITY(1,1) PRIMARY KEY,
  nombre   NVARCHAR(255)  NOT NULL,
  sigla    NVARCHAR(50)   NOT NULL,
  tipo     NVARCHAR(100)  NULL,
  estado   NVARCHAR(50)   NOT NULL DEFAULT 'Activa'
);

CREATE TABLE spl_supermercados_autorizados (
  supermercado_id  INT            IDENTITY(1,1) PRIMARY KEY,
  cadena           NVARCHAR(100)  NOT NULL,
  sucursal         NVARCHAR(255)  NOT NULL,
  municipio        NVARCHAR(100)  NOT NULL,
  direccion        NVARCHAR(MAX)  NULL,
  estado           NVARCHAR(50)   NOT NULL DEFAULT 'Activo'
);

-- ============================================================
-- NIVEL 1: afiliaciones (depende de empleadores y cajas_salud)
-- ============================================================

CREATE TABLE spl_afiliaciones (
  afiliacion_id    INT            IDENTITY(1,1) PRIMARY KEY,
  ci_beneficiaria  NVARCHAR(50)   NOT NULL,
  empleador_id     INT            NOT NULL REFERENCES spl_empleadores(empleador_id),
  caja_id          INT            NOT NULL REFERENCES spl_cajas_salud(caja_id),
  fecha_afiliacion NVARCHAR(20)   NOT NULL,
  nro_matricula    NVARCHAR(50)   NULL,
  tipo_subsidio    NVARCHAR(100)  NOT NULL,
  estado           NVARCHAR(50)   NOT NULL DEFAULT 'Activa'
);

CREATE INDEX idx_spl_afil_ci ON spl_afiliaciones(ci_beneficiaria);

-- ============================================================
-- NIVEL 2: certificados y asignaciones (dependen de afiliaciones)
-- ============================================================

CREATE TABLE spl_certificados_medicos (
  certificado_id        INT           IDENTITY(1,1) PRIMARY KEY,
  afiliacion_id         INT           NOT NULL REFERENCES spl_afiliaciones(afiliacion_id),
  fecha_emision         NVARCHAR(20)  NOT NULL,
  semana_gestacion      INT           NULL,
  fecha_probable_parto  NVARCHAR(20)  NULL,
  medico_responsable    NVARCHAR(255) NULL,
  estado                NVARCHAR(50)  NOT NULL DEFAULT 'Válido'
);

CREATE TABLE spl_asignaciones_mensuales (
  asignacion_id    INT             IDENTITY(1,1) PRIMARY KEY,
  afiliacion_id    INT             NOT NULL REFERENCES spl_afiliaciones(afiliacion_id),
  mes              INT             NOT NULL,
  gestion          INT             NOT NULL,
  monto_bs         NUMERIC(10,2)   NOT NULL,
  monto_productos  NUMERIC(10,2)   NULL,
  monto_carnes     NUMERIC(10,2)   NULL,
  estado           NVARCHAR(50)    NOT NULL DEFAULT 'Acreditado'
);

CREATE INDEX idx_spl_asig_gestion ON spl_asignaciones_mensuales(gestion, mes);

-- ============================================================
-- NIVEL 3: entregas (dependen de asignaciones y supermercados)
-- ============================================================

CREATE TABLE spl_entregas_agencia (
  entrega_ag_id    INT            IDENTITY(1,1) PRIMARY KEY,
  asignacion_id    INT            NOT NULL REFERENCES spl_asignaciones_mensuales(asignacion_id),
  ci_beneficiaria  NVARCHAR(50)   NOT NULL,
  fecha_entrega    NVARCHAR(20)   NOT NULL,
  productos        NVARCHAR(MAX)  NULL,
  lote             NVARCHAR(50)   NULL,
  peso_kg          NUMERIC(6,2)   NULL,
  punto_entrega    NVARCHAR(255)  NULL
);

CREATE INDEX idx_spl_entag_ci ON spl_entregas_agencia(ci_beneficiaria);

CREATE TABLE spl_entregas_supermercado (
  entrega_super_id  INT            IDENTITY(1,1) PRIMARY KEY,
  asignacion_id     INT            NOT NULL REFERENCES spl_asignaciones_mensuales(asignacion_id),
  ci_beneficiaria   NVARCHAR(50)   NOT NULL,
  supermercado_id   INT            NOT NULL REFERENCES spl_supermercados_autorizados(supermercado_id),
  fecha_retiro      NVARCHAR(20)   NOT NULL,
  tipo_carne        NVARCHAR(100)  NOT NULL,
  cantidad_kg       NUMERIC(6,2)   NULL,
  monto_bs          NUMERIC(10,2)  NULL
);

CREATE INDEX idx_spl_entsup_ci ON spl_entregas_supermercado(ci_beneficiaria);
