# Web Services MCPs

Categoría para MCPs orientados a consumo de servicios web y extracción controlada de información.

## Para qué sirve

Sirve para encapsular llamadas HTTP o GraphQL, aplicar políticas de seguridad y estandarizar respuestas antes de entregarlas a un cliente MCP.

## Casos de uso

- consultar APIs REST o GraphQL bajo un contrato fijo
- extraer datos de páginas web con límites explícitos
- consumir feeds RSS o Atom para automatizaciones posteriores

## Riesgos a controlar

- SSRF y acceso a endpoints no autorizados
- scraping agresivo o fuera de política
- respuestas demasiado grandes o sin filtros

## Comparativa rápida

| Módulo | Uso principal | Riesgo principal |
|---|---|---|
| `mcp-http-client` | llamadas HTTP generales | SSRF y hosts no permitidos |
| `mcp-graphql` | queries tipadas a APIs GraphQL | introspección excesiva o queries costosas |
| `mcp-rest-api` | integración con APIs REST | contratos inestables o paginación mal manejada |
| `mcp-web-scraper` | extracción estructurada de HTML | bloqueo del sitio o datos ruidosos |
| `mcp-rss-reader` | lectura de feeds | duplicados y fuentes no confiables |