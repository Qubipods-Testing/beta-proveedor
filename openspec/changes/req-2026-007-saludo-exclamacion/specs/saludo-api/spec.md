# Spec Delta

## Purpose
Servidor HTTP `node:http` que responde `GET /saludo?nombre=<texto>` con un saludo
personalizado y la fecha de generación, validando el nombre y usando un formato
único de error, para que un servicio consumidor (ROLE-01) lo use sin reimplementarlo.

## MODIFIED Requirements

### Requirement: Saludo exitoso
El sistema SHALL responder `GET /saludo?nombre=<texto>` con estado 200 y un cuerpo
JSON con el mensaje de saludo con signo de exclamación de apertura y cierre y la
fecha de generación en ISO 8601, recortando el nombre antes de usarlo (BR-01).

#### Scenario: Nombre válido
- **WHEN** se pide `GET /saludo?nombre=Ana` con el servidor levantado
- **THEN** responde 200 con `{ "mensaje": "¡Hola, Ana!", "generadoEn": "<fecha ISO 8601>" }`

#### Scenario: Nombre con espacios alrededor
- **WHEN** se pide `GET /saludo?nombre=%20Ana%20` con el servidor levantado
- **THEN** responde 200 con `{ "mensaje": "¡Hola, Ana!", "generadoEn": "<fecha ISO 8601>" }`, recortando los espacios antes de validar y de saludar
