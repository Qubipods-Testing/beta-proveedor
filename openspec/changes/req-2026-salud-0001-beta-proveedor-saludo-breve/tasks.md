# Tasks

## Serie A — saludoBreve(nombre)

- [ ] A.1 Crear `test/saludoBreve.test.js` con una prueba unitaria `node:test` para `AC-01.01.1`: `saludoBreve('Ana')` debe devolver `'Hola, Ana'`. Debe fallar en rojo porque `src/saludoBreve.js` todavía no existe.
- [ ] A.2 Crear `src/saludoBreve.js` exportando `saludoBreve(nombre)`, que devuelve `` `Hola, ${nombre}` ``.
- [ ] A.3 Correr `npm test` hasta que todas las pruebas (incluida la de A.1) pasen en verde.
- [ ] A.4 Correr `npx openspec validate req-2026-salud-0001-beta-proveedor-saludo-breve --strict` y dejarlo en verde.
