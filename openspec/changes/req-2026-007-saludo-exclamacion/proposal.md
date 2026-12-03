# Proposal

## Why

El DERCAS DEF-2026-007 v1.0.0 pide que el saludo de `GET /saludo` (publicado por
este repositorio, `beta-proveedor`, en el contrato `saludo-api` desde
REQ-2026-001) use signo de exclamación: hoy responde `Hola, <nombre>.` y debe
pasar a `¡Hola, <nombre>!`. El resto del comportamiento del endpoint (validación
del nombre, recorte por BR-01, formato único de error, `404`/`405`) no cambia.

## What Changes

- Se cambia el texto de `mensaje` en la respuesta `200` de `GET /saludo`: de
  `Hola, <nombre>.` a `¡Hola, <nombre>!` (US-01.01 / AC-01.01.1).
- Se actualiza la prueba existente en `test/saludo.test.js` que verifica el
  texto exacto del saludo (y la de BR-01, recorte de espacios) para esperar el
  nuevo formato con exclamación.
- Se publica una nueva versión del contrato `saludo-api` con el ejemplo de
  éxito actualizado (`¡Hola, Ana!`). El esquema (`SaludoResponse`) no cambia de
  forma: es un cambio compatible (solo cambia el valor de ejemplo, no el tipo
  ni los campos).

## Capabilities

### Modified Capabilities
- `saludo-api`: el saludo de `GET /saludo` se devuelve con signo de
  exclamación de apertura y cierre (`¡Hola, <nombre>!`) en vez de punto final.

### New Capabilities
(ninguna)

## Impact

- Código modificado: `src/server.js` (literal del mensaje de éxito) y
  `test/saludo.test.js` (aserciones del texto esperado), dentro de este
  repositorio (`beta-proveedor`).
- Contrato `saludo-api` republicado: mismo `SaludoResponse`, mismo
  `ErrorResponse`, único cambio es el valor del ejemplo `nombre-valido`
  (`mensaje`). Compatible: no hay consumidores que puedan romperse por un
  cambio de valor de ejemplo, y la forma del campo (`string`) no cambia.
- Sin cambios a otros sistemas, a datos existentes ni a la interfaz (el
  DERCAS no pide interfaz gráfica para esta solicitud).
- Plan incremental de una sola serie (INCR-01 / EPIC-01): el cambio del
  mensaje, su prueba y el contrato se mergean juntos.

## Non-goals

- No se agrega interfaz gráfica (el DERCAS no la pide para esta solicitud).
- No se cambia la validación del nombre, el formato de error, ni las
  respuestas `404`/`405` existentes.
- No se agregan dependencias de npm (se mantiene NFR-01 de REQ-2026-001).
