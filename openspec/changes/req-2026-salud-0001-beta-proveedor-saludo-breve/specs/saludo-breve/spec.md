# Spec Delta

## Purpose
Función `saludoBreve(nombre)` que devuelve un saludo breve a partir de un
nombre, independiente del endpoint HTTP `saludo-api` y de la función
equivalente `despedidaBreve` (repositorio `beta-consumidor`), sin llamarse
entre sí.

## ADDED Requirements

### Requirement: Saludo breve
El sistema SHALL exponer una función `saludoBreve(nombre)` que devuelve el
string `Hola, <nombre>`.

#### Scenario: Nombre presente
- **WHEN** se invoca `saludoBreve('Ana')`
- **THEN** devuelve `'Hola, Ana'`

#### Scenario: Formato exacto del saludo
- **WHEN** se invoca `saludoBreve('Luz')`
- **THEN** devuelve exactamente `'Hola, Luz'`, sin punto final ni espacios
  adicionales
