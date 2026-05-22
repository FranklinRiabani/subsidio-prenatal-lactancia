-- ============================================================
-- DROP TABLES — Sistema SPL
-- Orden: hijos primero, luego padres (por FK dependencies)
-- Azure SQL Server
-- ============================================================

-- Nivel 3: tablas que dependen de asignaciones y supermercados
IF OBJECT_ID('dbo.spl_entregas_agencia',       'U') IS NOT NULL DROP TABLE dbo.spl_entregas_agencia;
IF OBJECT_ID('dbo.spl_entregas_supermercado',  'U') IS NOT NULL DROP TABLE dbo.spl_entregas_supermercado;

-- Nivel 2: tablas que dependen de afiliaciones
IF OBJECT_ID('dbo.spl_certificados_medicos',   'U') IS NOT NULL DROP TABLE dbo.spl_certificados_medicos;
IF OBJECT_ID('dbo.spl_asignaciones_mensuales', 'U') IS NOT NULL DROP TABLE dbo.spl_asignaciones_mensuales;

-- Nivel 1: afiliaciones (depende de catálogos)
IF OBJECT_ID('dbo.spl_afiliaciones',           'U') IS NOT NULL DROP TABLE dbo.spl_afiliaciones;

-- Nivel 0: catálogos (sin dependencias)
IF OBJECT_ID('dbo.spl_supermercados_autorizados', 'U') IS NOT NULL DROP TABLE dbo.spl_supermercados_autorizados;
IF OBJECT_ID('dbo.spl_empleadores',            'U') IS NOT NULL DROP TABLE dbo.spl_empleadores;
IF OBJECT_ID('dbo.spl_cajas_salud',            'U') IS NOT NULL DROP TABLE dbo.spl_cajas_salud;
