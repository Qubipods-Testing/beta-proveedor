# Proposal

## Why

El DERCAS DEF-2026-SALUD-0001 v1.0.0 pide una función de saludo breve en este
repositorio (`beta-proveedor`), independiente del endpoint HTTP `saludo-api`
(REQ-2026-001/007): `saludoBreve(nombre)` debe devolver `Hola, <nombre>`. El
DERCAS indica explícitamente que esta función y `despedidaBreve(nombre)` (en
`beta-consumidor`) no se llaman entre sí: son dos funciones independientes,
cada una con su propia prueba unitaria.

## What Changes

- Se agrega la función `saludoBreve(nombre)` en `src/saludoBreve.js`, que
  devuelve el string `Hola, <nombre>` (US-01.01 / AC-01.01.1).
- Se agrega su prueba unitaria en `test/saludoBreve.test.js` con `node:test`.
- No se modifica el servidor HTTP existente (`src/server.js`) ni el contrato
  `saludo-api`: esta función es de uso interno (biblioteca), sin ruta HTTP.

## Capabilities

### New Capabilities
- `saludo-breve`: función `saludoBreve(nombre)` que devuelve `Hola, <nombre>`.

### Modified Capabilities
(ninguna)

## Impact

- Código nuevo: `src/saludoBreve.js` y `test/saludoBreve.test.js`, dentro de
  este repositorio (`beta-proveedor`).
- Sin cambios a `src/server.js`, al contrato `saludo-api` ni a otros sistemas.
- Sin interfaz gráfica (el DERCAS no la pide para esta solicitud).
- Esta solicitud toca además el repositorio `beta-consumidor` (función
  `despedidaBreve(nombre)`), fuera del alcance de este paquete: no se
  especifica aquí su trabajo.
- Plan incremental de una sola serie (INCR-01 / EPIC-01): la función y su
  prueba se mergean juntas.

## Non-goals

- No se agrega interfaz gráfica.
- No se publica ni se modifica ningún contrato compartido: el DERCAS indica
  que `saludoBreve` y `despedidaBreve` son independientes y no se llaman
  entre sí.
- No se toca el endpoint HTTP `GET /saludo` ni su contrato `saludo-api`.
- No se agregan dependencias de npm.
