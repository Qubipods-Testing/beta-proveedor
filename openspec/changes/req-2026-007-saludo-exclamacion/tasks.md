# Tasks

## Serie A — Saludo con signo de exclamación

- [ ] A.1 Actualizar `test/saludo.test.js`: la prueba `AC-01.01.1` (nombre válido) y la de BR-01 (recorte de espacios) deben esperar `{ "mensaje": "¡Hola, Ana!", ... }`. Deben fallar en rojo contra el servidor actual (que todavía responde con punto).
- [ ] A.2 Cambiar en `src/server.js` el literal del mensaje de éxito de `Hola, ${nombre}.` a `¡Hola, ${nombre}!`.
- [ ] A.3 Correr `npm test` hasta que todas las pruebas (incluidas las de A.1) pasen en verde.
- [ ] A.4 Actualizar `contracts/saludo-api.contract.json` del catálogo con el ejemplo `nombre-valido` en `¡Hola, Ana!` (mismo contenido que `openspec/changes/req-2026-007-saludo-exclamacion/contracts/saludo-api.contract.json`).
- [ ] A.5 Validar el contrato con `node .claude/skills/generate-spec/check-contracts.mjs openspec/changes/req-2026-007-saludo-exclamacion/contracts/saludo-api.contract.json` y dejarlo en verde.
- [ ] A.6 Correr `npx openspec validate req-2026-007-saludo-exclamacion --strict` y dejarlo en verde.
