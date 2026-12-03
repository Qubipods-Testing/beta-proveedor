# Design

## Context

Este repositorio (`beta-proveedor`) ya expone `GET /saludo?nombre=<texto>`
(REQ-2026-001/007, `src/server.js`). El DERCAS DEF-2026-SALUD-0001 v1.0.0 pide
algo distinto y más simple: una función `saludoBreve(nombre)` que devuelve
`Hola, <nombre>`, sin pasar por HTTP, sin validación adicional y sin llamar ni
ser llamada por `despedidaBreve(nombre)` (función equivalente en el
repositorio `beta-consumidor`, fuera de este paquete). No hay interfaz
gráfica en esta solicitud.

## Goals / Non-Goals

**Goals:**
- Agregar `saludoBreve(nombre)` en `src/saludoBreve.js` que devuelve
  `Hola, ${nombre}` (AC-01.01.1).
- Agregar su prueba unitaria en `test/saludoBreve.test.js`.

**Non-Goals:**
- No se modifica `src/server.js` ni el contrato `saludo-api`.
- No se agrega interfaz gráfica.
- No se agregan dependencias de npm.
- No se implementa `despedidaBreve` (repositorio `beta-consumidor`, fuera de
  este paquete).

## Decisions

- **ADR-01 · Función pura, sin validación de entrada** — el DERCAS define el
  resultado esperado como `saludoBreve(nombre)` → `Hola, <nombre>` sin
  mencionar casos de error, longitud máxima ni recorte de espacios (a
  diferencia de `saludo-api`, que sí los exige). Se implementa como una
  función pura que interpola `nombre` directamente, sin reutilizar la
  validación de `src/server.js`. Alternativa descartada: reusar
  `MAX_NOMBRE_LENGTH` y el recorte de `src/server.js` — el DERCAS no lo pide
  para esta función y las dos capacidades (`saludo-api`, `saludo-breve`)
  quedan independientes, como indica el DERCAS.
- **ADR-02 · Módulo separado, no ruta HTTP** — `saludoBreve` no se expone por
  `GET /saludo` ni por una ruta nueva: el DERCAS la describe como una función,
  sin mención de HTTP, y el contrato compartido declarado es "ninguno".

## Risks / Trade-offs

- `saludoBreve(nombre)` no valida `nombre` (vacío, tipo, longitud): es
  aceptable porque el DERCAS solo define el resultado esperado para el caso
  de un nombre presente y no pide manejo de errores para esta función.

## Entorno de ejecución del Qubipod

- El Qubipod trae Node 22 y corre `npm test` (`node --test`) directamente:
  `src/saludoBreve.js` y su prueba no usan red, PostgreSQL ni Docker, por lo
  que no hace falta ningún ajuste de entorno (RollForward, base en memoria,
  etc.).
- `npx openspec validate` corre con las mismas herramientas (`node`) ya
  disponibles en el Qubipod. No hay contratos en este paquete, por lo que no
  aplica `check-contracts.mjs`.

## Contratos

Sin contrato compartido: el DERCAS indica explícitamente que `saludoBreve`
(este repositorio, `beta-proveedor`) y `despedidaBreve` (`beta-consumidor`)
son funciones independientes, cada una con su propia prueba unitaria, y que
no se llaman entre sí. Este paquete no publica ni consume ningún contrato.
