# CLAUDE.md — Subsidio Prenatal y de Lactancia (SPL)

## Descripción del Proyecto

Sistema **SPL** (Subsidio Prenatal y de Lactancia), programa de subsidio mensual para trabajadoras formales afiliadas a cajas de salud en Bolivia. Tiene dos canales de entrega: productos nutricionales vía Agencia Distribuidora del SEDEM, y productos cárnicos vía supermercados autorizados (Hipermaxi, IC Norte, Fidalga). Proyecto educativo DW — UCB.

**Dominio Vercel:** `subsidio-prenatal-lactancia.vercel.app`

---

## Stack Técnico

Next.js 16+ (App Router, RSC) | shadcn/ui + Tailwind | Supabase | @tanstack/react-table | recharts | Vercel | TypeScript estricto

## Variables de Entorno

```env
NEXT_PUBLIC_SUPABASE_URL=<url>
NEXT_PUBLIC_SUPABASE_ANON_KEY=<key>
```

---

## Esquema de Base de Datos

### Tabla: `spl_afiliaciones`
```sql
CREATE TABLE spl_afiliaciones (
  afiliacion_id SERIAL PRIMARY KEY,
  ci_beneficiaria TEXT NOT NULL,
  empleador_id INTEGER NOT NULL REFERENCES spl_empleadores(empleador_id),
  caja_id INTEGER NOT NULL REFERENCES spl_cajas_salud(caja_id),
  fecha_afiliacion TEXT NOT NULL,
  nro_matricula TEXT,
  tipo_subsidio TEXT NOT NULL,
  estado TEXT NOT NULL DEFAULT 'Activa'
);
CREATE INDEX idx_spl_afil_ci ON spl_afiliaciones(ci_beneficiaria);
```

### Tabla: `spl_certificados_medicos`
```sql
CREATE TABLE spl_certificados_medicos (
  certificado_id SERIAL PRIMARY KEY,
  afiliacion_id INTEGER NOT NULL REFERENCES spl_afiliaciones(afiliacion_id),
  fecha_emision TEXT NOT NULL,
  semana_gestacion INTEGER,
  fecha_probable_parto TEXT,
  medico_responsable TEXT,
  estado TEXT NOT NULL DEFAULT 'Válido'
);
```

### Tabla: `spl_asignaciones_mensuales`
```sql
CREATE TABLE spl_asignaciones_mensuales (
  asignacion_id SERIAL PRIMARY KEY,
  afiliacion_id INTEGER NOT NULL REFERENCES spl_afiliaciones(afiliacion_id),
  mes INTEGER NOT NULL,
  gestion INTEGER NOT NULL,
  monto_bs NUMERIC(10,2) NOT NULL,
  monto_productos NUMERIC(10,2),
  monto_carnes NUMERIC(10,2),
  estado TEXT NOT NULL DEFAULT 'Acreditado'
);
CREATE INDEX idx_spl_asig_gestion ON spl_asignaciones_mensuales(gestion, mes);
```

### Tabla: `spl_entregas_agencia`
```sql
CREATE TABLE spl_entregas_agencia (
  entrega_ag_id SERIAL PRIMARY KEY,
  asignacion_id INTEGER NOT NULL REFERENCES spl_asignaciones_mensuales(asignacion_id),
  ci_beneficiaria TEXT NOT NULL,
  fecha_entrega TEXT NOT NULL,
  productos TEXT,
  lote TEXT,
  peso_kg NUMERIC(6,2),
  punto_entrega TEXT
);
CREATE INDEX idx_spl_entag_ci ON spl_entregas_agencia(ci_beneficiaria);
```

### Tabla: `spl_entregas_supermercado`
```sql
CREATE TABLE spl_entregas_supermercado (
  entrega_super_id SERIAL PRIMARY KEY,
  asignacion_id INTEGER NOT NULL REFERENCES spl_asignaciones_mensuales(asignacion_id),
  ci_beneficiaria TEXT NOT NULL,
  supermercado_id INTEGER NOT NULL REFERENCES spl_supermercados_autorizados(supermercado_id),
  fecha_retiro TEXT NOT NULL,
  tipo_carne TEXT NOT NULL,
  cantidad_kg NUMERIC(6,2),
  monto_bs NUMERIC(10,2)
);
CREATE INDEX idx_spl_entsup_ci ON spl_entregas_supermercado(ci_beneficiaria);
```

### Catálogo: `spl_empleadores`
```sql
CREATE TABLE spl_empleadores (
  empleador_id SERIAL PRIMARY KEY,
  nit TEXT NOT NULL,
  razon_social TEXT NOT NULL,
  tipo TEXT NOT NULL,
  nro_patronal TEXT,
  municipio TEXT
);
```

### Catálogo: `spl_cajas_salud`
```sql
CREATE TABLE spl_cajas_salud (
  caja_id SERIAL PRIMARY KEY,
  nombre TEXT NOT NULL,
  sigla TEXT NOT NULL,
  tipo TEXT,
  estado TEXT NOT NULL DEFAULT 'Activa'
);
```

### Catálogo: `spl_supermercados_autorizados`
```sql
CREATE TABLE spl_supermercados_autorizados (
  supermercado_id SERIAL PRIMARY KEY,
  cadena TEXT NOT NULL,
  sucursal TEXT NOT NULL,
  municipio TEXT NOT NULL,
  direccion TEXT,
  estado TEXT NOT NULL DEFAULT 'Activo'
);
```

> **DATOS SUCIOS:** Errores intencionales. NO limpiar.

---

## Estructura del Proyecto

```
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx                          # Dashboard
│   ├── afiliaciones/page.tsx
│   ├── certificados/page.tsx
│   ├── asignaciones/page.tsx
│   ├── entregas-agencia/page.tsx
│   ├── entregas-supermercado/page.tsx
│   ├── empleadores/page.tsx
│   ├── cajas-salud/page.tsx
│   ├── supermercados/page.tsx
│   ├── docs/page.tsx
│   └── api/
│       ├── afiliaciones/route.ts (+[id]/route.ts +download/route.ts)
│       ├── certificados/route.ts (+[id]/route.ts +download/route.ts)
│       ├── asignaciones/route.ts (+[id]/route.ts +download/route.ts)
│       ├── entregas-agencia/route.ts (+[id]/route.ts +download/route.ts)
│       ├── entregas-supermercado/route.ts (+[id]/route.ts +download/route.ts)
│       ├── empleadores/route.ts (+download/route.ts)
│       ├── cajas-salud/route.ts
│       ├── supermercados/route.ts
│       └── schema/route.ts
├── components/ (layout, dashboard, data-table, docs)
├── lib/supabase.ts, utils.ts
└── types/database.ts
```

---

## Páginas

### Dashboard (`/`)
- **Stats cards:** Afiliaciones activas, certificados válidos, asignaciones acreditadas, entregas agencia, entregas supermercado, monto total distribuido Bs
- **Gráfico barras agrupadas:** Entregas por canal (Agencia vs Supermercado) por mes
- **Gráfico pie:** Distribución por caja de salud
- **Gráfico pie:** Distribución por tipo de carne (vaca, cerdo, pollo, pescado)
- **Gráfico barras:** Top 10 empleadores por número de beneficiarias
- **Sidebar:** Links organizados por: Transaccionales | Catálogos | Docs

### Visor de tablas
- 8 tablas navegables con paginación y filtros
- En entregas_supermercado, mostrar logo/badge de la cadena (Hipermaxi, IC Norte, etc.)
- En asignaciones, mostrar split visual del monto: productos vs carnes
- **Colores:** Naranja cálido (#E67E22, #F5CBA7, #FDF2E9) — seguridad social

### Documentación (`/docs`)
- 8 tablas documentadas
- Sección explicando los dos canales de entrega
- Diagrama del flujo: afiliación → certificado → asignación → entrega

---

## API Endpoints

8 tablas con endpoints estándar:

| Tabla | List | By ID | Download |
|-------|------|-------|----------|
| afiliaciones | ✓ | ✓ | ✓ |
| certificados | ✓ | ✓ | ✓ |
| asignaciones | ✓ | ✓ | ✓ |
| entregas-agencia | ✓ | ✓ | ✓ |
| entregas-supermercado | ✓ | ✓ | ✓ |
| empleadores | ✓ | — | ✓ |
| cajas-salud | ✓ | — | — |
| supermercados | ✓ | — | — |
| schema | ✓ | — | — |

**Filtros:** `ci`, `caja_id`, `empleador_id`, `tipo_subsidio`, `estado`, `tipo_carne`, `cadena`, `gestion`, `mes`

**CORS abierto. Response: `system: "SPL"`.**

---

## Convenciones

- TypeScript estricto
- Server Components por defecto
- shadcn/ui + Tailwind
- CORS abierto
- Paleta: naranja (#E67E22, #F39C12, #FDF2E9)

## Comandos

```bash
npx create-next-app@16 subsidio-prenatal-lactancia --typescript --tailwind --eslint --app --src-dir
cd subsidio-prenatal-lactancia
npx shadcn@latest init
npx shadcn@latest add card table button badge sheet dialog tabs input select separator skeleton dropdown-menu
npm install @tanstack/react-table @supabase/supabase-js recharts
```
