# deleteRoute

DELETE `/routes/{id}`

Delete Route

Deletes an existing route and fences its event sources atomically. Receipts are retained for 24 hours.

## Authorization

```yaml
path: /routes/{id}
runtimePath: /routes/{id}
method: DELETE
operationId: deleteRoute
security:
  - oauth2:
      - endpoint:write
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
delete:
  operationId: deleteRoute
  summary: Delete Route
  tags:
    - Routes
  description: >-
    Deletes an existing route and fences its event sources atomically. Receipts are retained for 24
    hours.
  security:
    - oauth2:
        - endpoint:write
    - bearerAuth: []
  x-portos-delegated: true
  x-portos-resource-permission: true
  parameters:
    - $ref: /docs/references/parameters/IdempotencyKey.json
    - $ref: /docs/references/parameters/IfMatch.json
  responses:
    '200':
      description: Route deleted.
    '400':
      description: Invalid request, missing Idempotency-Key, or a request body was supplied.
    '404':
      description: Route not found.
    '409':
      description: Idempotency key in flight.
    '412':
      description: Stale If-Match.
    '422':
      description: Idempotency key payload conflict.
    '428':
      description: Missing If-Match.
```

## Linked components

- [IdempotencyKey.json](/docs/references/parameters/IdempotencyKey.json)
- [IfMatch.json](/docs/references/parameters/IfMatch.json)

Follow only the linked components needed for this operation. [Schema directory](/docs/for-ai/schemas.md). [Auth guide](/docs/for-ai/guides/authentication-and-dcr.md).
