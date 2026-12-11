# getRoute

GET `/routes/{id}`

Get Route

Reads the authorized stored route, including provider observations and the current writable-document ETag for a subsequent replacement or delete.

## Authorization

```yaml
path: /routes/{id}
runtimePath: /routes/{id}
method: GET
operationId: getRoute
security:
  - oauth2:
      - endpoint:read
  - bearerAuth: []
delegated: true
resourcePermissionRequired: true
```

## Complete operation contract

```yaml
path: /routes/{id}
parameters:
  - name: id
    in: path
    required: true
    description: URL-encoded complete route identifier.
    schema:
      type: string
get:
  operationId: getRoute
  summary: Get Route
  description: >-
    Reads the authorized stored route, including provider observations and the current
    writable-document ETag for a subsequent replacement or delete.
  tags:
    - Routes
  security:
    - oauth2:
        - endpoint:read
    - bearerAuth: []
  x-portos-delegated: true
  x-portos-resource-permission: true
  responses:
    '200':
      description: Route retrieved.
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
            externalId: office-light
            name:
              type: PLAIN
              value: Office light route
            interfaces:
              - name: port1/systems/zero/capability-interfaces/power
                version: '1.0'
                messages:
                  - name: turn-on
                  - name: turn-off
            ontologicalTypes:
              - light
    '404':
      description: Route not found.
```

## Linked components

- [ETag.json](/docs/references/headers/ETag.json)
- [Route.json](/docs/references/schemas/Route.json)

Follow only the linked components needed for this operation. [Schema directory](/docs/for-ai/schemas.md). [Auth guide](/docs/for-ai/guides/authentication-and-dcr.md).
