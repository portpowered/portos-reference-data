# deleteSimulator

DELETE `/endpoint-simulators/{id}`

Delete Simulator

Deletes the simulator and its associations atomically. Receipts are retained for 24 hours.

## Authorization

```yaml
path: /endpoint-simulators/{id}
runtimePath: /endpoint-simulators/{id}
method: DELETE
operationId: deleteSimulator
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
delete:
  operationId: deleteSimulator
  summary: Delete Simulator
  tags:
    - Endpoint Simulators
  description: Deletes the simulator and its associations atomically. Receipts are retained for 24 hours.
  x-portos-delegated: false
  x-portos-resource-permission: true
  security:
    - bearerAuth: []
  parameters:
    - $ref: /docs/references/parameters/IdempotencyKey.json
    - $ref: /docs/references/parameters/IfMatch.json
  responses:
    '200':
      description: Simulator deleted.
    '400':
      description: Missing or invalid key, or a DELETE body was supplied.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            code: IDEMPOTENCY_KEY_REQUIRED
            family: BAD_REQUEST
            message: Send an Idempotency-Key for this write and reuse it when retrying the same request.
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
    '409':
      description: Idempotency key in flight.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            code: IDEMPOTENCY_KEY_IN_FLIGHT
            family: CONFLICT
            message: The first request is still running. Retry the same key and payload after it finishes.
    '412':
      description: Stale If-Match.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            code: PRECONDITION_FAILED
            family: PRECONDITION_FAILED
            message: The resource has changed. Read it again and send its current etag in If-Match.
    '422':
      description: Idempotency key payload conflict.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            code: IDEMPOTENCY_KEY_REUSED
            family: UNPROCESSABLE_ENTITY
            message: This key was used for a different payload. Use a new key for the new logical request.
    '428':
      description: Missing If-Match.
      content:
        application/json:
          schema:
            $ref: /docs/references/schemas/Error.json
          example:
            code: PRECONDITION_REQUIRED
            family: PRECONDITION_REQUIRED
            message: >-
              Read the resource and send its current etag in If-Match before replacing or deleting
              it.
```

## Linked components

- [IdempotencyKey.json](/docs/references/parameters/IdempotencyKey.json)
- [IfMatch.json](/docs/references/parameters/IfMatch.json)
- [Error.json](/docs/references/schemas/Error.json)

Follow only the linked components needed for this operation. [Schema directory](/docs/for-ai/schemas.md). [Auth guide](/docs/for-ai/guides/authentication-and-dcr.md).
