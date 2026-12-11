# upsertRoute

POST `/routes`

Upsert Route

Creates a route when id is omitted, or fully replaces its writable document when id names an existing route. Provider-observed capabilities and metadata are read-only. A replacement requires the current If-Match; response receipts are retained for 24 hours.

## Authorization

```yaml
path: /routes
runtimePath: /routes
method: POST
operationId: upsertRoute
security:
  - oauth2:
      - endpoint:write
  - bearerAuth: []
delegated: true
resourcePermissionRequired: true
```

## Complete operation contract

```yaml
path: /routes
post:
  operationId: upsertRoute
  tags:
    - Routes
  description: >-
    Creates a route when id is omitted, or fully replaces its writable document when id names an
    existing route. Provider-observed capabilities and metadata are read-only. A replacement
    requires the current If-Match; response receipts are retained for 24 hours.
  parameters:
    - $ref: /docs/references/parameters/IdempotencyKey.json
    - $ref: /docs/references/parameters/ConditionalIfMatch.json
  requestBody:
    required: true
    content:
      application/json:
        schema:
          $ref: /docs/references/schemas/UpsertRouteRequest.json
        example:
          endpointId: port1/principals/example/endpoints/light-1
          pluginId: port1/principals/example/plugins/example
          pluginRouteId: light-route
          authLinkId: __none__
          name:
            type: PLAIN
            value: Office light route
  responses:
    '200':
      description: Stored route, including its current writable-document etag.
      headers:
        ETag:
          $ref: /docs/references/headers/ETag.json
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Route.json
          example:
            id: port1/principals/example/routes/light-1
            etag: '"v1"'
            associatedEndpointId: port1/principals/example/endpoints/light-1
            associatedPluginId: port1/principals/example/plugins/example
            associatedPluginRouteId: light-route
            associatedAuthLinkId: __none__
            externalId: ''
            name:
              type: PLAIN
              value: Office light route
            interfaces: []
            ontologicalTypes: []
    '400':
      description: Invalid request payload
    '404':
      description: Route ID does not exist.
    '409':
      description: Idempotency key is in flight.
    '412':
      description: If-Match does not match.
    '422':
      description: Idempotency key payload conflict.
    '428':
      description: Replacement requires If-Match.
    '500':
      description: Internal server error
  x-portos-delegated: true
  x-portos-resource-permission: true
  security:
    - oauth2:
        - endpoint:write
    - bearerAuth: []
  summary: Upsert Route
```

## Linked components

- [ETag.json](/docs/references/headers/ETag.json)
- [ConditionalIfMatch.json](/docs/references/parameters/ConditionalIfMatch.json)
- [IdempotencyKey.json](/docs/references/parameters/IdempotencyKey.json)
- [Route.json](/docs/references/schemas/Route.json)
- [UpsertRouteRequest.json](/docs/references/schemas/UpsertRouteRequest.json)

Follow only the linked components needed for this operation. [Schema directory](/docs/for-ai/schemas.md). [Auth guide](/docs/for-ai/guides/authentication-and-dcr.md).
