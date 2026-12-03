# Design

## Context

`beta-proveedor` ya expone `GET /saludo?nombre=<texto>` (REQ-2026-001,
`openspec/changes/req-2026-001-saludo-api`): un servidor `node:http` sin
dependencias de npm, con validación del nombre (obligatorio, máximo 50
caracteres, recortado por BR-01) y un formato único de error. El DERCAS
DEF-2026-007 v1.0.0 pide un único ajuste de texto: el saludo exitoso debe
llevar signo de exclamación (`¡Hola, <nombre>!`) en vez de punto final
(`Hola, <nombre>.`). No hay interfaz gráfica en esta solicitud.

## Goals / Non-Goals

**Goals:**
- Cambiar el literal del mensaje de éxito en `src/server.js` a
  `¡Hola, ${nombre}!` (AC-01.01.1).
- Actualizar las pruebas existentes en `test/saludo.test.js` que verifican el
  texto exacto (`AC-01.01.1` y la de BR-01) para el nuevo formato.
- Republicar el contrato `saludo-api` con el ejemplo de éxito actualizado,
  sin romper su forma.

**Non-Goals:**
- No se toca la validación del nombre, el recorte (BR-01), el formato de
  error, ni las respuestas `404`/`405`.
- No se agrega interfaz gráfica: el DERCAS no la pide para esta solicitud.
- No se agregan dependencias de npm (se mantiene NFR-01 de REQ-2026-001).

## Decisions

- **ADR-01 · Cambio de texto únicamente, sin tocar el esquema** — el DERCAS
  solo pide el signo de exclamación; `SaludoResponse` conserva `mensaje` como
  `string` y `generadoEn` como antes. Alternativa descartada: versionar el
  campo (por ejemplo `mensajeV2`) — innecesaria porque el tipo no cambia y el
  DERCAS no pide compatibilidad con el texto anterior.
- **Casing de `saludo-api`: camelCase, sin cambios, evidencia real observada**
  — la operación ya existe y responde en producción sintética: `src/server.js`
  construye `{ mensaje, generadoEn }` con `JSON.stringify` sobre un objeto
  literal (`src/server.js:30`), y el contrato publicado en
  `.ai-stack/contracts/saludo-api/contract.json` ya declara `"casing":
  "camelCase"` para esta misma operación. No hay motivo para revisar la
  decisión tomada en REQ-2026-001.

## Risks / Trade-offs

- Cambiar el texto exacto del saludo es, en principio, un cambio compatible
  de contrato (mismo esquema, otro valor de ejemplo). Si algún consumidor
  comparara el texto completo en vez de solo el campo `mensaje` como string,
  se vería afectado; el DERCAS no reporta consumidores actuales de
  `saludo-api` (REQ-2026-001 lo publicó "sin consumidores todavía"), así que
  el riesgo es bajo.

## Entorno de ejecución del Qubipod

- El Qubipod trae Node 22 y puede correr `npm test` (`node --test`)
  directamente: la suite existente levanta el servidor en un puerto efímero
  (`listen(0)`) y usa `fetch`, sin PostgreSQL ni Docker. No hace falta ningún
  ajuste de entorno (RollForward, base en memoria, etc.) para este cambio: se
  reutiliza exactamente el mismo mecanismo de prueba de REQ-2026-001.
- `node .claude/skills/generate-spec/check-contracts.mjs` y
  `npx openspec validate` corren con las mismas herramientas (`node`) ya
  disponibles en el Qubipod.

## Contratos

- **`saludo-api` (tipo `http-api`, parte `api`)** — contrato existente
  (publicado en 1.0.0 por REQ-2026-001) que esta solicitud republica con un
  cambio compatible: el ejemplo `nombre-valido` de la respuesta `200` pasa de
  `"mensaje": "Hola, Ana."` a `"mensaje": "¡Hola, Ana!"`. `SaludoResponse`,
  `ErrorResponse`, las respuestas `400`/`422` y sus ejemplos no cambian.
  - Casing: `camelCase`, sin cambios; evidencia citada arriba
    (`src/server.js:30` y `.ai-stack/contracts/saludo-api/contract.json`).
  - `404` y `405` siguen sin ser ejemplos del contrato: comportamiento del
    servidor fuera de la operación declarada, probado en `beta-proveedor`
    con `node:test` (sin cambios en esta solicitud).
  - Ejemplos: se mantienen uno positivo (`nombre-valido`, 200, texto
    actualizado) y dos negativos (`nombre-faltante` → 400,
    `nombre-muy-largo` → 422), sin cambios en los negativos.
  - Validado con `node .claude/skills/generate-spec/check-contracts.mjs
    openspec/changes/req-2026-007-saludo-exclamacion/contracts/saludo-api.contract.json`
    (`contracts: OK`).
