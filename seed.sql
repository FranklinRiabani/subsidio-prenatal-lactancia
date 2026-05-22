-- ============================================================
-- Script de datos de prueba — Sistema SPL
-- 10 registros por tabla | Azure SQL Server
-- Orden: catálogos → afiliaciones → certificados →
--        asignaciones → entregas
-- NOTA: Incluye errores intencionales (datos sucios)
-- ============================================================

BEGIN TRANSACTION;

-- ============================================================
-- 1. spl_cajas_salud
-- ============================================================
SET IDENTITY_INSERT spl_cajas_salud ON;

INSERT INTO spl_cajas_salud (caja_id, nombre, sigla, tipo, estado) VALUES
(1,  'Caja Nacional de Salud',                      'CNS',    'Nacional',    'Activa'),
(2,  'Caja de Seguro Social Militar',               'COSSMIL','Militar',     'Activa'),
(3,  'Caja Petrolera de Salud',                     'CPS',    'Sectorial',   'Activa'),
(4,  'Caja de Salud de la Banca Privada',           'CSBP',   'Sectorial',   'Activa'),
(5,  'Caja de Salud Cordes',                        'CORDES', 'Sectorial',   'Activa'),
(6,  'Caja de Salud de Caminos',                    'CSC',    'Sectorial',   'Activa'),
(7,  'Servicios de Salud S.A.',                     'SELSA',  'Privada',     'Activa'),
(8,  'Caja de Salud del Comercio',                  'CSCOM',  'Sectorial',   'Activa'),
(9,  'Caja de Salud COTEL',                         'COTEL',  'Sectorial',   'Inactiva'),  -- dato sucio: inactiva pero tiene afiliadas
(10, 'Caja de Salud del Magisterio Urbano',         'CSMU',   NULL,          'Activa');    -- dato sucio: tipo NULL

SET IDENTITY_INSERT spl_cajas_salud OFF;

-- ============================================================
-- 2. spl_empleadores
-- ============================================================
SET IDENTITY_INSERT spl_empleadores ON;

INSERT INTO spl_empleadores (empleador_id, nit, razon_social, tipo, nro_patronal, municipio) VALUES
(1,  '1020304050',  'Ministerio de Salud y Deportes',          'Público',  'PAT-0001',  'La Paz'),
(2,  '2030405060',  'YPFB Corporación',                        'Público',  'PAT-0002',  'La Paz'),
(3,  '3040506070',  'Banco Mercantil Santa Cruz S.A.',          'Privado',  'PAT-0003',  'Santa Cruz'),
(4,  '4050607080',  'Cerveceria Boliviana Nacional S.A.',       'Privado',  'PAT-0004',  'Cochabamba'),
(5,  '5060708090',  'ENTEL S.A.',                              'Mixto',    'PAT-0005',  'La Paz'),
(6,  '6070809010',  'Gobierno Autónomo Municipal de Cochabamba','Público',  'PAT-0006',  'Cochabamba'),
(7,  '7080901020',  'Clínica del Sur S.R.L.',                  'Privado',  'PAT-0007',  'La Paz'),
(8,  '8090102030',  'Supermercados Hipermaxi S.A.',             'Privado',  'PAT-0008',  'Santa Cruz'),
(9,  '9010203040',  'COSSMIL - Comando en Jefe',               'Militar',  NULL,        'La Paz'),  -- dato sucio: nro_patronal NULL
(10, '1234567890',  'Empresa Publica Produccion de Alimentos',  'Público',  'PAT-0010',  'Oruro');   -- dato sucio: sin tildes

SET IDENTITY_INSERT spl_empleadores OFF;

-- ============================================================
-- 3. spl_supermercados_autorizados
-- ============================================================
SET IDENTITY_INSERT spl_supermercados_autorizados ON;

INSERT INTO spl_supermercados_autorizados (supermercado_id, cadena, sucursal, municipio, direccion, estado) VALUES
(1,  'Hipermaxi', 'Equipetrol',      'Santa Cruz',   'Av. San Martín 3er Anillo',         'Activo'),
(2,  'Hipermaxi', 'Radial 27',       'Santa Cruz',   'Radial 27 y Av. Beni',              'Activo'),
(3,  'Hipermaxi', 'Sacaba',          'Cochabamba',   'Av. Villazón km 8',                 'Activo'),
(4,  'Hipermaxi', 'Quillacollo',     'Cochabamba',   'Av. Blanco Galindo km 12',          'Activo'),
(5,  'IC Norte',  'Miraflores',      'La Paz',       'Av. Busch 1148, Miraflores',        'Activo'),
(6,  'IC Norte',  'Sopocachi',       'La Paz',       'Av. 20 de Octubre esq. Rosendo',   'Activo'),
(7,  'IC Norte',  'El Alto',         'El Alto',      'Av. Juan Pablo II, Ciudad Satélite','Activo'),
(8,  'Fidalga',   'Mutualista',      'Santa Cruz',   'Av. Mutualista 2do Anillo',         'Activo'),
(9,  'Fidalga',   'Los Pozos',       'Santa Cruz',   'Calle Los Pozos 456',               'Activo'),
(10, 'Fidalga',   'Plan Tres Mil',   'Santa Cruz',   'UV-14 Mz-5 Plan 3000',             'Inactivo'); -- dato sucio: inactivo

SET IDENTITY_INSERT spl_supermercados_autorizados OFF;

-- ============================================================
-- 4. spl_afiliaciones
-- ============================================================
SET IDENTITY_INSERT spl_afiliaciones ON;

INSERT INTO spl_afiliaciones (afiliacion_id, ci_beneficiaria, empleador_id, caja_id, fecha_afiliacion, nro_matricula, tipo_subsidio, estado) VALUES
(1,  '7543210LP', 1, 1,  '2024-01-15', 'MAT-001', 'Prenatal',   'Activa'),
(2,  '8123456SC', 3, 3,  '2024-02-01', 'MAT-002', 'Lactancia',  'Activa'),
(3,  '6987654CB', 4, 5,  '2024-02-20', 'MAT-003', 'Prenatal',   'Activa'),
(4,  '5432198LP', 2, 2,  '2024-03-05', 'MAT-004', 'Prenatal',   'Activa'),
(5,  '9876543SC', 8, 1,  '2024-03-18', NULL,       'Lactancia',  'Activa'),  -- dato sucio: sin matrícula
(6,  '4321987CB', 6, 6,  '2024-04-02', 'MAT-006', 'Prenatal',   'Inactiva'),-- dato sucio: inactiva
(7,  '3219876LP', 7, 7,  '2024-04-15', 'MAT-007', 'lactancia',  'Activa'),  -- dato sucio: minúscula
(8,  '2198765OR', 10,8,  '2024-05-01', 'MAT-008', 'Prenatal',   'Activa'),
(9,  '1234567LP', 9, 9,  '2024-05-20', 'MAT-009', 'Lactancia',  'Activa'),
(10, '9988776SC', 5, 4,  '2024-06-01', 'mat-010', 'Prenatal',   'Activa');  -- dato sucio: matrícula en minúscula

SET IDENTITY_INSERT spl_afiliaciones OFF;

-- ============================================================
-- 5. spl_certificados_medicos
-- ============================================================
SET IDENTITY_INSERT spl_certificados_medicos ON;

INSERT INTO spl_certificados_medicos (certificado_id, afiliacion_id, fecha_emision, semana_gestacion, fecha_probable_parto, medico_responsable, estado) VALUES
(1,  1,  '2024-01-20', 12, '2024-07-15', 'Dr. Carlos Mamani Quispe',    'Válido'),
(2,  2,  '2024-02-05', NULL, NULL,        'Dra. Ana Torrez Flores',      'Válido'),   -- lactancia: sin semana ni parto
(3,  3,  '2024-02-25', 8,  '2024-09-01', 'Dr. Roberto Chávez Medina',   'Válido'),
(4,  4,  '2024-03-10', 20, '2024-08-20', 'Dra. Maria Gutierrez',        'Válido'),   -- dato sucio: sin apellido materno
(5,  5,  '2024-03-22', NULL, NULL,        'Dr. Luis Condori Apaza',      'Válido'),
(6,  6,  '2024-04-08', 16, '2024-10-05', 'Dra. Carmen Villca',          'Vencido'), -- dato sucio: vencido
(7,  7,  '2024-04-18', NULL, NULL,        'Dr. Pedro Alvarado Ramos',    'Válido'),
(8,  8,  '2024-05-05', 6,  '2024-11-20', 'Dra. Rosa Mamani',            'Válido'),
(9,  9,  '2024-05-25', NULL, NULL,        'Dr. Jorge Flores Huanca',     'Válido'),
(10, 10, '2024-06-05', 24, '2024-12-10', NULL,                          'Válido');  -- dato sucio: médico NULL

SET IDENTITY_INSERT spl_certificados_medicos OFF;

-- ============================================================
-- 6. spl_asignaciones_mensuales
-- ============================================================
SET IDENTITY_INSERT spl_asignaciones_mensuales ON;

INSERT INTO spl_asignaciones_mensuales (asignacion_id, afiliacion_id, mes, gestion, monto_bs, monto_productos, monto_carnes, estado) VALUES
(1,  1,  2, 2024, 350.00, 245.00,  105.00, 'Acreditado'),
(2,  2,  2, 2024, 350.00, 245.00,  105.00, 'Acreditado'),
(3,  3,  3, 2024, 350.00, 245.00,  105.00, 'Acreditado'),
(4,  4,  3, 2024, 350.00, 245.00,  105.00, 'Acreditado'),
(5,  5,  4, 2024, 350.00, NULL,    NULL,   'Acreditado'),  -- dato sucio: montos parciales NULL
(6,  6,  4, 2024, 350.00, 245.00,  105.00, 'Anulado'),    -- dato sucio: anulado (afiliación inactiva)
(7,  7,  5, 2024, 350.00, 245.00,  105.00, 'Acreditado'),
(8,  8,  5, 2024, 350.00, 245.00,  105.00, 'Acreditado'),
(9,  9,  6, 2024, 350.00, 245.00,  105.00, 'Acreditado'),
(10, 10, 6, 2024, 400.00, 280.00,  120.00, 'Acreditado'); -- monto diferente

SET IDENTITY_INSERT spl_asignaciones_mensuales OFF;

-- ============================================================
-- 7. spl_entregas_agencia
-- ============================================================
SET IDENTITY_INSERT spl_entregas_agencia ON;

INSERT INTO spl_entregas_agencia (entrega_ag_id, asignacion_id, ci_beneficiaria, fecha_entrega, productos, lote, peso_kg, punto_entrega) VALUES
(1,  1,  '7543210LP', '2024-02-28', 'Leche en polvo, harina de quinua, aceite',  'LOTE-2024-A01', 5.20, 'Agencia Central La Paz'),
(2,  2,  '8123456SC', '2024-02-29', 'Leche en polvo, arroz, fideo',             'LOTE-2024-A01', 4.80, 'Agencia Norte Santa Cruz'),
(3,  3,  '6987654CB', '2024-03-30', 'Leche en polvo, harina, azucar',           'LOTE-2024-B02', 5.00, 'Agencia Cochabamba Centro'),  -- dato sucio: sin tilde en azúcar
(4,  4,  '5432198LP', '2024-03-29', 'Leche en polvo, quinua, aceite vegetal',   'LOTE-2024-B02', 5.20, 'Agencia Central La Paz'),
(5,  5,  '9876543SC', '2024-04-30', 'Leche en polvo, arroz, fideo, aceite',     'LOTE-2024-C03', 5.50, 'Agencia Sur Santa Cruz'),
(6,  6,  '4321987CB', '2024-04-30', 'Leche en polvo, harina de maiz',           'LOTE-2024-C03', 4.50, 'Agencia Cochabamba Norte'),  -- dato sucio: asignación anulada con entrega registrada
(7,  7,  '3219876LP', '2024-05-31', 'Leche en polvo, quinua, fideo',            'LOTE-2024-D04', 5.20, 'Agencia Miraflores La Paz'),
(8,  8,  '2198765OR', '2024-05-30', 'Leche en polvo, arroz integral, aceite',   'LOTE-2024-D04', 5.00, 'Agencia Oruro'),
(9,  9,  '1234567LP', '2024-06-28', 'Leche en polvo, harina de quinua, azúcar', 'LOTE-2024-E05', NULL, 'Agencia El Alto'),           -- dato sucio: peso NULL
(10, 10, '9988776SC', '2024-06-29', 'Leche en polvo, aceite, fideo, arroz',     'LOTE-2024-E05', 5.80, 'Agencia Este Santa Cruz');

SET IDENTITY_INSERT spl_entregas_agencia OFF;

-- ============================================================
-- 8. spl_entregas_supermercado
-- ============================================================
SET IDENTITY_INSERT spl_entregas_supermercado ON;

INSERT INTO spl_entregas_supermercado (entrega_super_id, asignacion_id, ci_beneficiaria, supermercado_id, fecha_retiro, tipo_carne, cantidad_kg, monto_bs) VALUES
(1,  1,  '7543210LP', 5, '2024-02-25', 'Vaca',    2.50, 105.00),
(2,  2,  '8123456SC', 1, '2024-02-26', 'Pollo',   3.00, 105.00),
(3,  3,  '6987654CB', 3, '2024-03-27', 'Cerdo',   2.20, 105.00),
(4,  4,  '5432198LP', 6, '2024-03-28', 'Vaca',    2.50, 105.00),
(5,  5,  '9876543SC', 2, '2024-04-26', 'Pescado', 4.00, 105.00),
(6,  6,  '4321987CB', 4, '2024-04-27', 'Pollo',   3.00, 105.00),  -- dato sucio: asignación anulada
(7,  7,  '3219876LP', 7, '2024-05-28', 'Vaca',    2.50, 105.00),
(8,  8,  '2198765OR', 8, '2024-05-29', 'Cerdo',   2.20, 105.00),
(9,  9,  '1234567LP', 5, '2024-06-25', 'Pescado', 4.00, 105.00),
(10, 10, '9988776SC', 9, '2024-06-27', 'pollo',   3.00, 120.00); -- dato sucio: minúscula en tipo_carne

SET IDENTITY_INSERT spl_entregas_supermercado OFF;

COMMIT TRANSACTION;

-- ============================================================
-- Verificación
-- ============================================================
SELECT 'spl_cajas_salud'              AS tabla, COUNT(*) AS registros FROM spl_cajas_salud               UNION ALL
SELECT 'spl_empleadores',                        COUNT(*)             FROM spl_empleadores                UNION ALL
SELECT 'spl_supermercados_autorizados',           COUNT(*)             FROM spl_supermercados_autorizados  UNION ALL
SELECT 'spl_afiliaciones',                        COUNT(*)             FROM spl_afiliaciones               UNION ALL
SELECT 'spl_certificados_medicos',                COUNT(*)             FROM spl_certificados_medicos       UNION ALL
SELECT 'spl_asignaciones_mensuales',              COUNT(*)             FROM spl_asignaciones_mensuales     UNION ALL
SELECT 'spl_entregas_agencia',                    COUNT(*)             FROM spl_entregas_agencia           UNION ALL
SELECT 'spl_entregas_supermercado',               COUNT(*)             FROM spl_entregas_supermercado
ORDER BY tabla;
