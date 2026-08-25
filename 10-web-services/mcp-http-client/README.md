# mcp-http-client

MCP para ejecutar llamadas HTTP con políticas de control sobre método, destino y tamaño de respuesta.

## Para qué sirve

Permite exponer consultas HTTP útiles a un cliente MCP evitando riesgos clásicos como SSRF, hosts no autorizados o respuestas descontroladas.

## Casos de uso

- consultar una API interna o pública aprobada
- validar estado de un endpoint
- obtener un JSON reducido para otro flujo MCP

## Qué debe controlar

- allowlist de hosts
- métodos permitidos
- timeout y tamaño máximo de respuesta
- encabezados seguros y saneados

## Uso rápido

```bash
cd 10-web-services/mcp-http-client
npm ci
npm test
```
