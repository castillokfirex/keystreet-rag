<div align="center">

# KEY STREET

**E-commerce multi-tenant de sneakers en Colombia con asistente IA (RAG), visor 3D 360°, probador anatómico local y pedidos verificados por WhatsApp.**

[![CI](https://github.com/castillokfirex/keystreet-rag/actions/workflows/ci.yml/badge.svg)](https://github.com/castillokfirex/keystreet-rag/actions/workflows/ci.yml)
[![Demo en vivo](https://img.shields.io/badge/Demo-en_vivo-C9E265?style=for-the-badge&logo=vercel&logoColor=111111)](https://keystreet-rag.vercel.app)
[![Licencia MIT](https://img.shields.io/badge/Licencia-MIT-111111?style=for-the-badge)](LICENSE)
[![React 19](https://img.shields.io/badge/React-19-111111?style=for-the-badge&logo=react&logoColor=61DAFB)](frontend/)
[![Spring Boot 3.5](https://img.shields.io/badge/Spring_Boot-3.5-1F3A2E?style=for-the-badge&logo=springboot&logoColor=white)](backend-java/)
[![Java 21](https://img.shields.io/badge/Java-21-0F172A?style=for-the-badge&logo=openjdk&logoColor=white)](backend-java/)
[![FastAPI](https://img.shields.io/badge/FastAPI-RAG-009688?style=for-the-badge&logo=fastapi&logoColor=white)](rag-service/)
[![PostgreSQL 16 + pgvector](https://img.shields.io/badge/PostgreSQL_16-pgvector-336791?style=for-the-badge&logo=postgresql&logoColor=white)](db/)
[![Google Gemini](https://img.shields.io/badge/Google-Gemini_AI-4285F4?style=for-the-badge&logo=googlegemini&logoColor=white)](rag-service/)
[![Three.js](https://img.shields.io/badge/Three.js-Visor_3D-111111?style=for-the-badge&logo=threedotjs&logoColor=white)](frontend/)
[![Docker Compose](https://img.shields.io/badge/Docker-Compose-2496ED?style=for-the-badge&logo=docker&logoColor=white)](docker-compose.yml)

<br />

[**Demo en vivo**](https://keystreet-rag.vercel.app) · [Inicio rápido](#-inicio-rápido) · [Decisiones técnicas](#-decisiones-técnicas) · [English](#-in-english) · [Galería](#-galería-de-la-plataforma) · [Arquitectura](#-arquitectura) · [Asistente Kast](#-asistente-ia-kast-rag-sin-conservar-pdfs) · [Swagger y DBeaver](#-swagger-y-base-de-datos-dbeaver) · [Seguridad](#-seguridad)

<br />

<img src="docs/screenshots/01-inicio.png" alt="Portada editorial de Key Street" width="100%" />

</div>

---

## ✨ ¿Qué hace único a Key Street?

Key Street une una **tienda editorial de sneakers pensada para Colombia** con una **arquitectura RAG segura en la nube** donde el PDF original nunca se persiste:

1. **Tienda rápida, editorial y 100 % fotográfica:** 14 siluetas de 7 marcas (Nike, Jordan, Adidas, New Balance, Converse, Vans y Puma), todas con fotos de estudio optimizadas en AVIF/WebP, precios en COP, 4 descuentos automáticos entre 10 % y 15 % y pedido por WhatsApp con talla obligatoria y precio calculado en el servidor.
2. **Asistente IA Kast con evidencia verificada:** el administrador sube guías de tallas, fichas técnicas o políticas en PDF desde `/admin/documents`; el servidor los procesa en RAM (`tmpfs`), los indexa con OCR + embeddings de 768 dimensiones en `pgvector` y **elimina el PDF original con verificación**. Kast responde citando **documento y página** — y si no hay evidencia, lo dice sin inventar.
3. **Visor 3D 360° y Probador Anatómico 100 % privado:** modelos `.glb` interactivos con puntos calientes de materiales y un probador corporal personalizable (estatura, complexión, prendas y foto opcional procesada únicamente en el navegador con MediaPipe, eliminada al instante sin enviarse a la red).

---

## 🌐 Demo en vivo

**[keystreet-rag.vercel.app](https://keystreet-rag.vercel.app)** — se abre en el navegador, sin instalar nada.

La demo es el mismo frontend compilado en **modo demo** (`npm run build:demo`): las llamadas a la API se responden dentro del navegador con el catálogo real del proyecto, así que se puede recorrer la tienda, el pedido por WhatsApp, el visor 3D, el probador, el asistente Kast y el panel de administración sin backend.

| Qué probar | Cómo |
|---|---|
| Búsqueda por siglas | Escribe `AF1`, `AJ4` o `NB 550` en el buscador |
| Asistente con citas | Abre Kast y pregunta *"¿El Samba OG tiene horma estrecha?"* o *"¿Cómo mido mi pie?"* |
| Respuesta honesta | Pregunta algo fuera de las guías: Kast responde *sin evidencia* en vez de inventar |
| Panel admin | `/admin/login` con `demo@keystreet.co` / `demo-keystreet` |

> En la demo, las respuestas de Kast están preparadas a partir de la guía real (`rag-service/tests/fixtures/guia_tallas.pdf`) y la subida de PDF se simula. La versión completa (Docker) ejecuta el RAG real con pgvector y Gemini.

---

## 🖼️ Galería de la plataforma

<table>
  <tr>
    <td width="50%" align="center">
      <strong>Catálogo editorial y filtros sincronizados</strong><br /><br />
      <img src="docs/screenshots/02-catalogo.png" alt="Catálogo editorial Key Street" width="100%" />
    </td>
    <td width="50%" align="center">
      <strong>Ficha de producto, tallas EU y pedido por WhatsApp</strong><br /><br />
      <img src="docs/screenshots/03-detalle.png" alt="Detalle de producto Key Street" width="100%" />
    </td>
  </tr>
  <tr>
    <td width="65%" align="center">
      <strong>Asistente Kast con citas verificadas por página</strong><br /><br />
      <img src="docs/screenshots/04-asistente-kast.png" alt="Chat de Kast con citas verificadas" width="100%" />
    </td>
    <td width="35%" align="center">
      <strong>Experiencia móvil responsive</strong><br /><br />
      <img src="docs/screenshots/05-catalogo-movil.png" alt="Catálogo en móvil" width="240" />
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <strong>Probador 3D con avatar personalizable</strong><br /><br />
      <img src="docs/screenshots/06-probador-3d.png" alt="Probador 3D con avatar, piel, cabello y ropa" width="100%" />
    </td>
    <td width="50%" align="center">
      <strong>Panel admin: PDF indexados y borrado verificado</strong><br /><br />
      <img src="docs/screenshots/07-panel-admin.png" alt="Panel administrativo de documentos PDF" width="100%" />
    </td>
  </tr>
</table>

---

## 🧩 Características principales

| Área | Capacidades implementadas |
|---|---|
| **Tienda y Catálogo** | 14 modelos activos (7 marcas), tallas `EU 36–44` (`126` variantes), precios reales en COP, 4 descuentos automáticos (`10 %–15 %`), rejilla continua de 2/3/4 columnas, cambio de ángulo al pasar el mouse, búsqueda y filtros sincronizados en URL. |
| **Pedidos por WhatsApp** | Exige talla seleccionada, valida stock y calcula totales/descuentos en el backend (`POST /api/v1/public/orders/whatsapp-intent`), registra trazabilidad en `whatsapp_order_intents` y abre `wa.me` con el mensaje armado por el servidor. |
| **Asistente IA (Kast)** | Subida segura de PDFs (PDFBox + Tika + ClamAV opcional), OCR Tesseract (`spa+eng`) para PDFs escaneados, fragmentos de 500–1.000 tokens con solape, búsqueda híbrida vectorial + texto completo `es_unaccent` (RRF), respuestas con citas validadas y estado `NO_EVIDENCE` sin alucinaciones. |
| **Visor 3D y Probador** | Visor 360° Three.js / React Three Fiber con *hotspots* de materiales y probador anatómico con avatar personalizable y estimación postural MediaPipe 100 % en navegador; carga diferida (`lazy`) para mantener la portada ligera (`≤ 120 kB` gzip). |
| **Multi-tenant & Admin** | Aislamiento en 3 capas (`X-Tenant-Slug` / JWT → Hibernate `@TenantId` → PostgreSQL *Row-Level Security* forzado), autenticación JWT + refresh rotado en cookie `HttpOnly` y panel admin para **Documentos**, **Productos** y **Auditoría RAG**. |

---

## 🏗️ Arquitectura

```mermaid
flowchart LR
  U([Cliente / Admin]) -->|HTTPS :443| F[Nginx + React 19]
  F -->|/api/v1| B[Spring Boot 3.5<br/>Java 21]
  B -->|JDBC + RLS| P[(PostgreSQL 16<br/>+ pgvector)]
  B -->|PDF temporal<br/>tmpfs en RAM| R[rag-service<br/>FastAPI + LangChain]
  R -->|fragmentos y vectores| P
  R -->|embeddings y chat| G{{Google Gemini API}}
  R -.->|callback de indexación| B
```

### Ciclo efímero de un PDF (sin almacenar el binario)

```mermaid
sequenceDiagram
  participant A as Admin (navegador)
  participant B as Backend Spring Boot
  participant R as rag-service (FastAPI)
  participant DB as PostgreSQL + pgvector
  A->>B: Sube PDF por HTTPS (tamaño, MIME, Tika, PDFBox, ClamAV)
  B->>B: Guarda temporal en tmpfs (RAM) + SHA-256
  B-)R: Ingesta asíncrona (INTERNAL_API_TOKEN)
  R->>R: Extracción, OCR Tesseract, secciones y chunks 500–1.000 tokens
  R->>DB: Texto + vector(768) + página + sección + modelo
  R-->>B: Callback con conteo de fragmentos y páginas OCR
  B->>B: Verifica conteo/modelo y BORRA el PDF temporal
  B-->>A: INDEXED · "PDF temporal eliminado ✓ verificado"
```

| Servicio | Stack | Puerto | Función |
|---|---|---|---|
| `frontend` | React 19, Vite, TypeScript, Tailwind v4, Nginx | `80` / `443` | Tienda pública, panel admin, chat Kast, visor 3D y probador |
| `backend-java` | Spring Boot 3.5, Java 21, JPA/Hibernate 6, PDFBox | `8080` *(local)* | API REST, JWT, catálogo, pedidos WhatsApp y ciclo del PDF |
| `rag-service` | Python 3.11, FastAPI, LangChain, PyMuPDF, Tesseract | `8000` *(interno)* | OCR, fragmentación, embeddings Gemini, búsqueda híbrida y citas |
| `postgres` | PostgreSQL 16 + `pgvector` (HNSW + GIN `es_unaccent`) | `5432` *(local)* | Datos transaccionales, `vector(768)`, auditoría y RLS |

---

## 🧠 Decisiones técnicas

Las decisiones que más pesan en el diseño, y por qué se tomaron:

| Decisión | Por qué |
|---|---|
| **Búsqueda híbrida con RRF** (vectorial top 30 + texto completo `es_unaccent` top 30, fusión *Reciprocal Rank Fusion* k = 60) | Los embeddings captan el sentido, pero fallan con referencias exactas (`CW2288-111`, `EU 42`); el texto completo las encuentra. RRF combina ambos sin calibrar puntajes |
| **Citas validadas en el servidor** y respuesta `NO_EVIDENCE` sin llamar al modelo | El modelo solo puede citar fragmentos recuperados; una cita inventada se descarta. Si no hay evidencia, ni siquiera se gasta una llamada a la IA |
| **El PDF nunca se persiste**: `tmpfs` en RAM, borrado verificado y *janitor* cada 5 min | Requisito de privacidad del cliente: en la base solo quedan texto, vectores y metadatos |
| **Multi-tenant con Row Level Security** en PostgreSQL y `tenantId` fijado por el servidor | El aislamiento no depende de que cada consulta recuerde filtrar: lo impone la base de datos |
| **JWT de 15 min en memoria + refresh rotado en cookie `HttpOnly`** | Un XSS no puede leer tokens persistidos y un refresh robado se invalida al rotar |
| **Proveedor de IA detrás de una interfaz** (`providers/base.py`) | Cambiar Gemini por otro proveedor es configuración, no reescritura |
| **Presupuesto de 120 kB gzip** en la portada y carga diferida de `three` y MediaPipe | La tienda abre rápido en móvil; el 3D y el probador solo se descargan cuando se usan |
| **Probador con foto 100 % local** (MediaPipe en WASM) | La foto corporal nunca sale del navegador |

---

## 🚀 Inicio rápido

Requisitos: **Git**, **Docker Desktop** y **PowerShell**. Opcional: `mkcert` para certificados TLS locales sin advertencias.

```powershell
git clone https://github.com/castillokfirex/keystreet-rag.git
cd keystreet-rag
.\scripts\gen-dev-secrets.ps1       # crea .env con secretos aleatorios (nunca se sube a git)
mkcert -install
mkcert -cert-file infra/certs/dev.crt -key-file infra/certs/dev.key localhost 127.0.0.1
docker compose up -d --build        # la primera compilación tarda unos minutos
docker compose ps                   # confirmar los 4 servicios en estado "healthy"
```

- **Tienda pública:** `https://localhost`
- **Panel administrativo:** `https://localhost/admin/login`
- **Swagger UI (OpenAPI):** `http://localhost:8080/swagger-ui/index.html`

> **IA real vs. modo demo offline:** pega tu `GEMINI_API_KEY` en `.env` con `AI_PROVIDER=gemini` para usar Google Gemini real. Sin clave, puedes probar en modo demo determinista con `docker compose -f docker-compose.yml -f docker-compose.e2e.yml up -d --build`. Guía completa de variables y producción en [`docs/despliegue.md`](docs/despliegue.md).

### Credenciales de desarrollo

| Usuario | Rol | Contraseña | Uso |
|---|---|---|---|
| `admin@keystreet.co` | `ADMIN_TENANT` | `KeyStreet2026!` | Ingreso al panel admin (`https://localhost/admin/login`) y endpoints `/api/v1/admin/**` |
| `cliente@keystreet.co` | `CUSTOMER` | `KeyStreet2026!` | Pruebas de autenticación por API (`/api/v1/auth/login`, `/api/v1/me`) y verificación `403` en rutas admin |

> ⚠️ Solo para desarrollo local. **Cambia o elimina estos usuarios antes de publicar en producción.** En llamadas directas a la API envía el encabezado `X-Tenant-Slug: key-street`.

---

## 🔌 Swagger y Base de Datos (DBeaver)

### Swagger UI
- Abre **`http://localhost:8080/swagger-ui/index.html`** *(directo al backend; Nginx en `:443` solo proxea `/api/`)*.
- Para probar rutas protegidas: inicia sesión en `POST /api/v1/auth/login` (header `X-Tenant-Slug: key-street`) y pega el `accessToken` en **Authorize** (`Bearer`).

### DBeaver / psql
| Parámetro | Valor en local |
|---|---|
| **Host / Puerto** | `localhost` · `5432` |
| **Base de datos** | `keystreet` |
| **Usuario / Clave** | `postgres` · valor de `POSTGRES_PASSWORD` en tu `.env` |

También puedes abrir una consola `psql` directamente sin instalar clientes externos:
```powershell
docker compose exec postgres psql -U postgres -d keystreet
```

---

## 🤖 Asistente IA Kast (RAG sin conservar PDFs)

Los documentos oficiales de prueba y demostración están en [`rag-service/tests/fixtures/`](rag-service/tests/fixtures/):
- [`guia_tallas.pdf`](rag-service/tests/fixtures/guia_tallas.pdf): fichas técnicas, materiales, pesos, precios en COP, equivalencias EU 36–44 y guía de regalos para los 14 modelos activos.
- [`ficha_escaneada.pdf`](rag-service/tests/fixtures/ficha_escaneada.pdf): documento solo-imagen (sin capa de texto) para demostrar extracción OCR con Tesseract sobre garantías, envíos en Colombia y cuidado de gamuza/cuero/lona.

Para indexarlos desde la interfaz, entra a `https://localhost/admin/documents`, súbelos y verifica el estado `INDEXED` junto a `eliminado ✓ verificado`.

---

## 🔐 Seguridad

| Riesgo | Medida implementada |
|---|---|
| **Fuga entre tiendas** | `tenant_id` resuelto en servidor + Hibernate `@TenantId` + PostgreSQL RLS forzado con roles sin `BYPASSRLS` |
| **PDF malicioso** | Límite de tamaño/páginas, triple validación (`Content-Type`, Apache Tika, firma `%PDF-`), rechazo de cifrado/JS/`/Launch`/embebidos en PDFBox y ClamAV opcional |
| **Persistencia del PDF** | Almacenamiento efímero en `tmpfs` (RAM), borrado verificado al terminar la ingesta y *janitor* periódico; cero binarios en BD |
| **Robo de sesión** | *Access token* JWT (15 min) solo en memoria + *refresh token* rotado en cookie `HttpOnly` + CSP estricta en Nginx |
| **Alucinaciones / Injection** | Contexto delimitado, `temperature=0.1`, validación de citas `[n]` contra fragmentos reales en BD y respuesta `NO_EVIDENCE` cuando falta soporte |
| **Privacidad biométrica** | La foto del probador 3D se procesa 100 % en el navegador y se revoca el `blob:` al instante |

---

## 🧪 Pruebas y calidad

Cada push y pull request ejecuta los tres frentes en [GitHub Actions](https://github.com/castillokfirex/keystreet-rag/actions/workflows/ci.yml): frontend (tipos, lint, unitarias, build y presupuesto de peso), servicio RAG (ruff, mypy, pytest con PostgreSQL en Testcontainers) y backend (pruebas unitarias e integración con Testcontainers). Para correrlos en local:

```powershell
# Frontend: tipos, lint, unitarias, build y presupuesto de peso (<= 120 kB gzip en /)
cd frontend; npm run typecheck; npm run lint; npm run test -- --run; npm run build; npx size-limit

# Backend (integración con Testcontainers + WireMock)
cd backend-java; .\mvnw.cmd -B -ntp verify

# Servicio RAG
uv --directory rag-service run ruff check .
uv --directory rag-service run python -m mypy app
uv --directory rag-service run python -m pytest -m "not live and not ocr" -q

# Base de datos y extremo a extremo (con el stack levantado)
docker compose exec -T postgres psql -U postgres -d keystreet -v ON_ERROR_STOP=1 -f /db-tests/verify_seed.sql
docker compose exec -T postgres psql -U postgres -d keystreet -v ON_ERROR_STOP=1 -f /db-tests/verify_rls.sql
.\scripts\smoke.ps1
cd frontend; npx playwright test
```

---

## 📂 Estructura y documentación

```text
keystreet-rag/
├─ frontend/          React 19 + Vite (tienda, admin, chat Kast, visor 3D y probador)
├─ backend-java/      Spring Boot 3.5: API REST, seguridad multi-tenant, ciclo del PDF
├─ rag-service/       FastAPI + LangChain: OCR, chunking, Gemini embeddings y citas
├─ db/                schema.sql · seed.sql · migrations/ · tests/ (seed y RLS)
├─ infra/             Nginx (reverse proxy + TLS) y certificados de desarrollo
├─ scripts/           Secretos, smoke test, catálogo, procesamiento de imágenes, 3D y capturas
├─ assets/            Manifiestos de licencias de imágenes y modelos 3D
└─ docs/              Despliegue, cumplimiento RAG, fuentes de precios, créditos y capturas
```

| Documento | Contenido |
|---|---|
| [`docs/despliegue.md`](docs/despliegue.md) | `.env`, abrir en otro PC, producción en VPS y checklist de seguridad |
| [`docs/cumplimiento-requerimientos.md`](docs/cumplimiento-requerimientos.md) | Trazabilidad frente a [`Requerimientos.md`](Requerimientos.md) |
| [`docs/catalogo-fuentes.md`](docs/catalogo-fuentes.md) | Precios en COP, referencias oficiales y modelos retirados |
| [`docs/creditos-imagenes.md`](docs/creditos-imagenes.md) | Licencias y fuentes de imágenes del catálogo |
| [`docs/creditos-3d.md`](docs/creditos-3d.md) | Validación y autoría de modelos `.glb` |
| [`PLAN.md`](PLAN.md) · [`PROGRESS.md`](PROGRESS.md) | Plan técnico maestro y bitácora por fases |

---

## 📄 Créditos y licencias

El código se publica bajo la [licencia MIT](LICENSE). Las imágenes de producto de Wikimedia Commons respetan sus licencias libres acreditadas en [`docs/creditos-imagenes.md`](docs/creditos-imagenes.md). Las marcas y logotipos visibles pertenecen a sus respectivos titulares y su aparición en este repositorio es estrictamente con fines académicos.

---

## 🇬🇧 In English

**Key Street** is a multi-tenant sneaker e-commerce for Colombia with an AI shopping assistant built on **RAG**.

- **Stack:** React 19 + Vite + TypeScript · Spring Boot 3.5 (Java 21) · FastAPI + LangChain · PostgreSQL 16 + pgvector · Google Gemini · Docker Compose.
- **RAG:** admins upload PDF size guides; they are processed in RAM, OCR'd when scanned, chunked (500–1,000 tokens), embedded (768-d) and indexed. The **original PDF is never stored** (verified deletion). Answers use **hybrid search** (vector + Spanish full-text, fused with RRF) filtered by tenant, and every citation is validated server-side; with no evidence the assistant says so instead of hallucinating.
- **Security:** Row Level Security per tenant, short-lived JWT in memory + rotating `HttpOnly` refresh cookie, triple PDF validation (MIME, Tika, magic bytes) and PDFBox checks for encrypted/JS/launch actions.
- **Frontend:** editorial storefront, WhatsApp checkout with server-side pricing, lazy-loaded 3D viewer and a body-fitting room whose photo analysis runs fully in the browser; 120 kB gzip budget on the home page.
- **Quality:** unit and integration tests (Testcontainers) across the three services, running on GitHub Actions.

**[Live demo](https://keystreet-rag.vercel.app)** (in-browser mocked API) · Admin: `demo@keystreet.co` / `demo-keystreet`.
