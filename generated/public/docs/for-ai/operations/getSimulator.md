# getSimulator

GET `/endpoint-simulators/{id}`

Get Simulator

Read one simulator with its persisted writable-document etag and observed associations.

## Authorization

```yaml
path: /endpoint-simulators/{id}
runtimePath: /endpoint-simulators/{id}
method: GET
operationId: getSimulator
security:
  - bearerAuth: []
delegated: false
resourcePermissionRequired: true
```

## Complete operation contract

```yaml
path: /endpoint-simulators/{id}
parameters:
  - name: id
    in: path
    required: true
    description: >-
      URL-encoded complete simulator identifier. A retained legacy identifier addresses only its
      exact stored simulator row.
    schema:
      type: string
      pattern: >-
        ^(?:port1/[a-z][a-z0-9]*(?:-[a-z0-9]+)*/[A-Za-z0-9][A-Za-z0-9._@+=:~-]{0,254}/endpoint-simulators/[A-Za-z0-9][A-Za-z0-9._@+=:~-]{0,254}|port1\.simulator\.[A-Za-z0-9][A-Za-z0-9._@+=:~-]{0,254})$
get:
  operationId: getSimulator
  summary: Get Simulator
  tags:
    - Endpoint Simulators
  x-portos-delegated: false
  x-portos-resource-permission: true
  security:
    - bearerAuth: []
  responses:
    '200':
      description: Simulator retrieved.
      headers:
        ETag:
          $ref: /docs/references/headers/ETag.json
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Simulator.json
          example:
            id: port1/principals/example/endpoint-simulators/front-door
            etag: '"3"'
            name:
              type: PLAIN
              value: Front door camera
            device_type: CAMERA
            configuration:
              eventProfile: DOORBELL
            associatedEndpointId: port1/principals/example/endpoints/front-door
            associatedAuthLinkId: __none__
            associatedRouteId: port1/principals/example/routes/front-door
            created_at: '2026-10-27T09:00:00Z'
            updated_at: '2026-10-27T09:05:00Z'
    '404':
      description: Simulator not found.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            code: NOT_FOUND
            family: NOT_FOUND
            message: The resource does not exist. Read the collection and use an existing resource ID.
  description: Read one simulator with its persisted writable-document etag and observed associations.
```

## Linked components

- [ETag.json](/docs/references/headers/ETag.json)
- [Error.json](/docs/references/schemas/Error.json)
- [Simulator.json](/docs/references/schemas/Simulator.json)

Follow only the linked components needed for this operation. [Schema directory](/docs/for-ai/schemas.md). [Auth guide](/docs/for-ai/guides/authentication-and-dcr.md).
